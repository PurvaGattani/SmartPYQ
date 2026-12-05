# SmartPYQ — Development Progress

**Institution:** Ramdeobaba University (RBU), Nagpur  
**Project Directory:** `C:\Users\purva\OneDrive\Desktop\PYQ Project`  
**Last Updated:** 2026-12-05

---

## Phase 0: Complete Project Audit — COMPLETED

### Audit Summary
- **Frontend Stack:** React `19.3.1`, Vite `8.4.1`, React Router DOM `7.18.7`, Lucide React `1.87.0`.
- **Backend Stack:** FastAPI `0.165.1`, Uvicorn `0.55.0`, Pydantic `2.14.4`, `ollama` `0.6.5` inside `backend/venv/`.
- **AI Runtime:** Local Ollama with `llama3.2:3b` (`2.0 GB`) verified working via FastAPI `/chat`.
- **Database:** PostgreSQL is **not** installed/running on the machine yet (`psql` / service not present).
- **PYQ Data Status:** 6 clearly labelled demonstration records in `src/pages/Library.jsx`. Zero actual university PDFs in the repository. Official RBU external FTP (`117.240.136.5`), campus FTP (`172.16.191.17`), and GitHub-referenced FTP (`117.254.209.21`) all timed out on port 21 from the current network.
- **Reference Portal Findings (`https://rbu-pyq-portal.pages.dev/`):**
  - Requires institutional login accepting `@rbunagpur.in` and `@rknec.edu` (NOT `@rknec.in`).
  - Organizes papers via **Programme → Department → Subject Folders / All Department Papers**, with **Regular papers sorted first (newest year first)**, **Year / Type / Season / Subject** filters, **Grid / List** view toggle, **Starred Papers**, **Global autocomplete search**, and an **embedded PDF preview modal** with Download & Fullscreen.
  - AI Study Assistant (`/chat`) uses a dark ChatGPT-style layout with collapsible conversation history sidebar, 2×2 suggested prompt cards, and RAG-backed answers.
- **Known Issues Found in Audit:**
  1. `npm run lint` fails with 1 error in `src/ThemeContext.jsx:70` (`react-refresh/only-export-components` for `useTheme`).
  2. `src/pages/Login.jsx` navigates directly to `/dashboard` with no email domain validation or real session/auth.
  3. `src/pages/Dashboard.jsx` has `--` placeholder stats, hardcoded academic profile (`PG` / `5th Semester`), non-functional `Performance` link (`href="#"`), non-functional `LogOut` icon, and no mobile sidebar navigation.
  4. `src/pages/Library.jsx` uses 6 hardcoded demo items, lacks Course/Programme hierarchy, Subject Folders, List/Grid toggle, Starred papers, and real PDF preview/download (`alert(...)` placeholders).
  5. `src/pages/Assistant.jsx` connects to `http://127.0.0.1:8000/chat`, but lacks live backend health status check, dark-theme enforcement, clickable Recent Chats / Settings link, mobile sidebar drawer, RAG citations, and displays outdated disclaimer text ("Actual AI model integration is coming next").

---

## Phased Roadmap

- [x] **Phase 0:** Complete Project Audit & Reference Portal Inspection
- [x] **Phase 1:** Frontend Stabilization (ESLint clean, `@rbunagpur.in`/`@rknec.edu` login validation & protected routes, responsive mobile drawers on Dashboard & Assistant, honest demo stats, dark-themed AI Assistant with saved local chat history & live `/health` check, updated `backend/main.py` + `backend/requirements.txt`)
- [x] **Phase 2:** Complete PYQ Library & PDF Viewer (Programme → Department → Subject Folders → Paper List/Grid hierarchy, Regular-first & newest-year-first sorting, dynamic exam-type filters, Starred Papers, Global autocomplete search, Embedded `PdfViewerModal` with page/zoom/fullscreen/download & Ask AI shortcut, 6 clearly labelled 2-page demo PDFs in `public/demo-papers/`)
- [ ] **Phase 3:** Backend & Database Setup (PostgreSQL + pgvector or SQLite fallback if PostgreSQL not yet installed, structured REST APIs, validation, CORS/env config)
- [ ] **Phase 4:** PDF Import & Processing System (Authorized PDF/ZIP upload, PyMuPDF text extraction, OCR fallback, metadata extraction, duplicate detection, organized storage, Admin Panel)
- [ ] **Phase 5:** AI & RAG Integration (Document chunking & embeddings, semantic search, repeated question detection, important topic analysis, exam trends, syllabus-based unit mapping, source citations)
- [ ] **Phase 6:** Authentication & Admin Panel (Verified `@rbunagpur.in` / `@rknec.edu` auth, protected routes, roles, Admin dashboard)
- [ ] **Phase 7:** Testing, Security Review & Deployment Readiness
