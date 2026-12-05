import { useState, useEffect, useRef, useCallback } from "react";
import {
  BookOpen,
  BrainCircuit,
  MessageSquare,
  Plus,
  Settings,
  PanelLeft,
  Sparkles,
  Paperclip,
  ArrowUp,
  GraduationCap,
  Clock,
  FileText,
  User,
  Menu,
  X,
  Trash2,
  Sun,
  Moon
} from "lucide-react";

import { Link, useSearchParams } from "react-router-dom";
import { useTheme } from "../context/themeContext";
import "./Assistant.css";

const API_BASE = "http://127.0.0.1:8000";
const CHATS_KEY = "smartpyq-chats";

function loadSavedChats() {
  try {
    const raw = localStorage.getItem(CHATS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function Assistant() {
  const { isDark, updateSetting } = useTheme();
  const [searchParams] = useSearchParams();
  const [input, setInput] = useState(() => searchParams.get("prompt") || "");
  const [chats, setChats] = useState(() => loadSavedChats());
  const [activeChatId, setActiveChatId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [backendStatus, setBackendStatus] = useState({
    state: "checking",
    label: "Checking backend..."
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(CHATS_KEY, JSON.stringify(chats));
  }, [chats]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages, isLoading]);

  const fetchHealthStatus = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE}/health`);
      if (!response.ok) throw new Error("Health check failed");
      const data = await response.json();
      if (data.ollama_connected) {
        return {
          state: "online",
          label: `Ollama Connected (${data.model || "llama3.2:3b"})`
        };
      }
      return {
        state: "warning",
        label: "API Ready · Ollama Offline"
      };
    } catch {
      return {
        state: "offline",
        label: "Backend Offline · Retry"
      };
    }
  }, []);

  const checkHealth = useCallback(async () => {
    setBackendStatus({ state: "checking", label: "Checking backend..." });
    const nextStatus = await fetchHealthStatus();
    setBackendStatus(nextStatus);
  }, [fetchHealthStatus]);

  useEffect(() => {
    let cancelled = false;
    fetchHealthStatus().then((nextStatus) => {
      if (!cancelled) {
        setBackendStatus(nextStatus);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [fetchHealthStatus]);

  const upsertChat = (chatId, title, nextMessages) => {
    setChats((prev) => {
      const exists = prev.some((c) => c.id === chatId);
      if (exists) {
        return prev.map((c) =>
          c.id === chatId
            ? { ...c, messages: nextMessages, updatedAt: new Date().toISOString() }
            : c
        );
      }
      return [
        {
          id: chatId,
          title,
          messages: nextMessages,
          updatedAt: new Date().toISOString()
        },
        ...prev
      ];
    });
  };

  const handleSend = async (e) => {
    e.preventDefault();
    const question = input.trim();
    if (!question || isLoading) return;

    const currentChatId = activeChatId || `chat-${Date.now()}`;
    const chatTitle =
      question.length > 38 ? `${question.slice(0, 38)}...` : question;

    if (!activeChatId) {
      setActiveChatId(currentChatId);
    }

    const userMessage = {
      role: "user",
      text: question
    };

    const updatedWithUser = [...messages, userMessage];
    setMessages(updatedWithUser);
    upsertChat(currentChatId, chatTitle, updatedWithUser);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: question,
          history: messages.slice(-8)
        })
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.detail || `Backend request failed (${response.status}).`);
      }

      if (typeof data.reply !== "string" || !data.reply.trim()) {
        throw new Error("The assistant returned an empty response. Please try again.");
      }

      const aiMessage = {
        role: "assistant",
        text: data.reply
      };

      const updatedWithAi = [...updatedWithUser, aiMessage];
      setMessages(updatedWithAi);
      upsertChat(currentChatId, chatTitle, updatedWithAi);
      setBackendStatus({
        state: "online",
        label: `Ollama Connected (${data.model || "llama3.2:3b"})`
      });
    } catch (error) {
      const errorMessage = {
        role: "assistant",
        text:
          error.message ||
          "Unable to connect to the SmartPYQ backend. Please ensure FastAPI (port 8000) and Ollama are running."
      };
      const updatedWithError = [...updatedWithUser, errorMessage];
      setMessages(updatedWithError);
      upsertChat(currentChatId, chatTitle, updatedWithError);
      checkHealth();
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewChat = () => {
    if (isLoading) return;
    setActiveChatId(null);
    setMessages([]);
    setInput("");
    setSidebarOpen(false);
  };

  const handleSelectChat = (chat) => {
    if (isLoading) return;
    setActiveChatId(chat.id);
    setMessages(chat.messages || []);
    setSidebarOpen(false);
  };

  const handleDeleteChat = (e, chatId) => {
    e.stopPropagation();
    setChats((prev) => prev.filter((c) => c.id !== chatId));
    if (activeChatId === chatId) {
      setActiveChatId(null);
      setMessages([]);
    }
  };

  const handleSuggestion = (prompt) => {
    setInput(prompt);
  };

  return (
    <div className={`assistant-layout ${isDark ? "assistant-dark" : "assistant-light"}`}>
      {sidebarOpen && (
        <div
          className="assistant-backdrop"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside className={`assistant-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="assistant-brand-row">
          <div className="assistant-brand">
            <div className="assistant-brand-icon">
              <BookOpen size={22} />
            </div>
            <span>Smart<span>PYQ</span></span>
          </div>

          <button
            type="button"
            className="assistant-close-btn"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={19} />
          </button>
        </div>

        <button
          type="button"
          className="new-chat-button"
          onClick={handleNewChat}
          disabled={isLoading}
        >
          <Plus size={17} />
          New Chat
        </button>

        <div className="assistant-menu-label">WORKSPACE</div>

        <Link
          to="/dashboard"
          className="assistant-menu-item"
          onClick={() => setSidebarOpen(false)}
        >
          <PanelLeft size={18} />
          Dashboard
        </Link>

        <Link
          to="/library"
          className="assistant-menu-item"
          onClick={() => setSidebarOpen(false)}
        >
          <BookOpen size={18} />
          PYQ Library
        </Link>

        <div className="assistant-menu-item active">
          <BrainCircuit size={18} />
          AI Assistant
        </div>

        <div className="assistant-history">
          <p>RECENT CHATS</p>

          {chats.length > 0 ? (
            chats.map((chat) => (
              <div
                key={chat.id}
                role="button"
                tabIndex={0}
                className={`history-item ${activeChatId === chat.id ? "active" : ""}`}
                onClick={() => handleSelectChat(chat)}
                onKeyDown={(e) => e.key === "Enter" && handleSelectChat(chat)}
              >
                <MessageSquare size={15} />
                <span title={chat.title}>{chat.title}</span>
                <button
                  type="button"
                  className="history-delete-btn"
                  aria-label="Delete chat"
                  onClick={(e) => handleDeleteChat(e, chat.id)}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))
          ) : (
            <p className="history-empty">No saved conversations yet.</p>
          )}
        </div>

        <div className="assistant-sidebar-footer">
          <button
            type="button"
            className="assistant-theme-btn"
            onClick={() => updateSetting("mode", isDark ? "light" : "dark")}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
            <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
          </button>

          <Link
            to="/settings"
            className="assistant-sidebar-bottom"
            onClick={() => setSidebarOpen(false)}
          >
            <Settings size={17} />
            <span>Appearance Settings</span>
          </Link>
        </div>
      </aside>

      {/* Main Area */}
      <main className="assistant-main">
        <header className="assistant-header">
          <div className="assistant-header-left">
            <button
              type="button"
              className="assistant-mobile-toggle"
              aria-label="Open assistant menu"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={20} />
            </button>
            <div>
              <p>SMART STUDY WORKSPACE</p>
              <h2>AI Study Assistant</h2>
            </div>
          </div>

          <button
            type="button"
            className={`assistant-status ${backendStatus.state}`}
            onClick={checkHealth}
            title="Click to re-check backend connection"
          >
            <span></span>
            {backendStatus.label}
          </button>
        </header>

        {messages.length === 0 ? (
          <>
            {/* Welcome Section */}
            <section className="assistant-welcome">
              <div className="assistant-welcome-icon">
                <Sparkles size={30} />
              </div>

              <h1>Your personal AI study partner.</h1>

              <p>
                Ask questions, understand difficult concepts,
                and prepare smarter for Ramdeobaba University exams.
              </p>
            </section>

            {/* Suggested Prompts */}
            <section className="suggestion-section">
              <div className="suggestion-heading">
                <h3>What would you like to study today?</h3>
                <p>Choose a starting point</p>
              </div>

              <div className="suggestion-grid">
                <div
                  className="suggestion-card"
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    handleSuggestion("Explain Support Vector Machines (SVM) with kernel trick in simple words for a 5-mark exam answer")
                  }
                  onKeyDown={(e) =>
                    e.key === "Enter" &&
                    handleSuggestion("Explain Support Vector Machines (SVM) with kernel trick in simple words for a 5-mark exam answer")
                  }
                >
                  <div className="suggestion-icon purple">
                    <BookOpen size={21} />
                  </div>
                  <h4>Explain a Topic</h4>
                  <p>Understand difficult concepts in simple words.</p>
                </div>

                <div
                  className="suggestion-card"
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    handleSuggestion("Create structured 5-mark exam notes on BCNF and database normalization with examples")
                  }
                  onKeyDown={(e) =>
                    e.key === "Enter" &&
                    handleSuggestion("Create structured 5-mark exam notes on BCNF and database normalization with examples")
                  }
                >
                  <div className="suggestion-icon blue">
                    <FileText size={21} />
                  </div>
                  <h4>Structured Exam Notes</h4>
                  <p>Prepare concise, exam-ready 5-mark answers.</p>
                </div>

                <div
                  className="suggestion-card"
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    handleSuggestion("Solve a step-by-step CPU scheduling numerical using SJF and Round Robin")
                  }
                  onKeyDown={(e) =>
                    e.key === "Enter" &&
                    handleSuggestion("Solve a step-by-step CPU scheduling numerical using SJF and Round Robin")
                  }
                >
                  <div className="suggestion-icon green">
                    <GraduationCap size={21} />
                  </div>
                  <h4>Step-by-Step Numericals</h4>
                  <p>Walk through calculations and algorithms clearly.</p>
                </div>

                <div
                  className="suggestion-card"
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    handleSuggestion("Give me a quick revision checklist and practice questions for Computer Networks OSI & TCP/IP")
                  }
                  onKeyDown={(e) =>
                    e.key === "Enter" &&
                    handleSuggestion("Give me a quick revision checklist and practice questions for Computer Networks OSI & TCP/IP")
                  }
                >
                  <div className="suggestion-icon orange">
                    <Clock size={21} />
                  </div>
                  <h4>Quick Revision</h4>
                  <p>Revise important topics before your exams.</p>
                </div>
              </div>
            </section>
          </>
        ) : (
          /* Conversation */
          <section className="chat-messages">
            {messages.map((message, index) => (
              <div
                className={`chat-message ${message.role}`}
                key={index}
              >
                <div className="message-avatar">
                  {message.role === "user" ? (
                    <User size={18} />
                  ) : (
                    <Sparkles size={18} />
                  )}
                </div>

                <div className="message-content">
                  <strong>
                    {message.role === "user" ? "You" : "SmartPYQ AI"}
                  </strong>

                  <p>{message.text}</p>
                </div>
              </div>
            ))}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="chat-message assistant">
                <div className="message-avatar">
                  <Sparkles size={18} />
                </div>

                <div className="message-content">
                  <strong>SmartPYQ AI</strong>
                  <p>Generating response with local Ollama...</p>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </section>
        )}

        {/* Chat Input */}
        <section className="assistant-chat-area">
          <form className="chat-input-box" onSubmit={handleSend}>
            <textarea
              placeholder="Ask anything about your subjects, syllabus or exam prep..."
              rows="2"
              maxLength={4000}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend(e);
                }
              }}
            />

            <div className="chat-input-footer">
              <button
                type="button"
                className="attach-button"
                disabled
                title="RAG document & PDF context integration coming in Phase 5"
              >
                <Paperclip size={18} />
                <span>PYQ RAG context (Phase 5)</span>
              </button>

              <button
                type="submit"
                className="send-button"
                disabled={!input.trim() || isLoading}
                aria-label="Send message"
              >
                <ArrowUp size={19} />
              </button>
            </div>
          </form>

          <p className="assistant-disclaimer">
            Powered by local Ollama (llama3.2:3b) via FastAPI.
            Repository RAG &amp; citation grounding will be connected in Phase 5.
            Always verify answers against your official RBU syllabus.
          </p>
        </section>
      </main>
    </div>
  );
}

export default Assistant;
