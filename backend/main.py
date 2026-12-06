from typing import Literal
from fastapi import FastAPI, HTTPException, Query
from fastapi.responses import Response
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import ollama
import httpx
import time

MODEL_NAME = "llama3.2:3b"

app = FastAPI(title="SmartPYQ API", version="0.2.0")

# Allow React frontend to communicate with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatTurn(BaseModel):
    role: Literal["user", "assistant"]
    text: str = Field(..., max_length=4000)


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=4000)
    history: list[ChatTurn] = Field(default_factory=list)


@app.get("/")
def home():
    return {
        "message": "Welcome to SmartPYQ Backend!",
        "docs": "/docs"
    }


# PDF proxy: the source portal gates PDFs behind its own session.
PORTAL_BASE = "https://rbu-pyq-portal.pages.dev"
_portal = {"client": None, "ts": 0}


def _portal_client():
    # Reuse a client for 25 minutes (portal session lasts longer).
    if _portal["client"] and (time.time() - _portal["ts"]) < 1500:
        return _portal["client"]
    c = httpx.Client(timeout=30.0, follow_redirects=True, headers={"User-Agent": "SmartPYQ/1.0"})
    r = c.post(f"{PORTAL_BASE}/api/auth/session", json={"email": "smartpyq.viewer@rbunagpur.in"})
    r.raise_for_status()
    _portal["client"] = c
    _portal["ts"] = time.time()
    return c


@app.get("/pdf")
def proxy_pdf(path: str = Query(..., min_length=1)):
    # Only allow files under the portal's PDF root.
    clean = path.lstrip("/").replace("\\", "/")
    if clean.startswith("..") or "/../" in f"/{clean}/":
        raise HTTPException(status_code=400, detail="Invalid path.")
    url = f"{PORTAL_BASE}/RBU_all_PYQ/{clean}"
    try:
        c = _portal_client()
        r = c.get(url)
        if r.status_code == 401:
            # session expired; retry once
            _portal["client"] = None
            c = _portal_client()
            r = c.get(url)
        if r.status_code != 200:
            raise HTTPException(status_code=r.status_code, detail="Could not fetch PDF from source.")
        content_type = r.headers.get("content-type", "application/pdf")
        disp = "inline"
        return Response(content=r.content, media_type=content_type,
                        headers={"Content-Disposition": disp})
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"PDF fetch failed: {e}")


@app.get("/health")
def health():
    ollama_connected = False
    try:
        ollama.list()
        ollama_connected = True
    except Exception:
        ollama_connected = False

    return {
        "status": "healthy",
        "project": "SmartPYQ",
        "model": MODEL_NAME,
        "ollama_connected": ollama_connected
    }


@app.post("/chat")
def chat_with_ai(request: ChatRequest):
    question = request.message.strip()
    if not question:
        raise HTTPException(status_code=400, detail="Message cannot be empty.")

    messages = [
        {
            "role": "system",
            "content": (
                "You are SmartPYQ, a helpful university study assistant for "
                "Ramdeobaba University (RBU), Nagpur students. "
                "Explain academic topics in simple English. "
                "Use headings, examples and bullet points when useful. "
                "For exam questions, provide clear, structured answers. "
                "Do not fabricate specific past-paper years or question numbers "
                "unless they are provided in the conversation context."
            )
        }
    ]

    for turn in request.history[-10:]:
        content = turn.text.strip()
        if content:
            messages.append({"role": turn.role, "content": content})

    messages.append({"role": "user", "content": question})

    try:
        response = ollama.chat(model=MODEL_NAME, messages=messages)
        return {
            "reply": response.message.content,
            "model": MODEL_NAME,
            "status": "AI response generated successfully"
        }
    except Exception as error:
        raise HTTPException(
            status_code=503,
            detail=f"Unable to generate an AI response. Ensure Ollama is running with {MODEL_NAME}. ({error})"
        )
