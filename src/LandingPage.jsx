
import {
  BookOpen,
  BrainCircuit,
  Search,
  ArrowRight,
  GraduationCap,
  FileText,
  Sparkles,
  BarChart3,
  ShieldCheck,
  Menu,
  X,
  CheckCircle2
} from "lucide-react";

import { useState } from "react";
import { Link } from "react-router-dom";
import "./App.css";

function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <Link to="/" className="logo">
          <div className="logo-icon"><BookOpen size={23} /></div>
          <span>Smart<span className="logo-highlight">PYQ</span></span>
        </Link>

        <button
          className="mobile-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "show-menu" : ""}`}>
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#assistant" onClick={() => setMenuOpen(false)}>AI Assistant</a>
        </div>

        <div className="nav-actions">
          <Link
            to="/login"
            className="login-btn"
            onClick={() => setMenuOpen(false)}
          >
            Log in
          </Link>

          <Link
            to="/login"
            className="primary-btn"
            onClick={() => setMenuOpen(false)}
          >
            Get Started <ArrowRight size={16} />
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <div className="announcement">
            <Sparkles size={15} />
            <span>Built for RBU Students</span>
          </div>

          <h1>
            Your Exams.<br />
            Your Preparation.<br />
            <span>One Smart Platform.</span>
          </h1>

          <p className="hero-description">
            Access previous year question papers, discover important
            topics and prepare smarter with your personal AI study assistant.
          </p>

          <div className="hero-buttons">
            <Link to="/login" className="primary-btn large-btn">
              Explore SmartPYQ <ArrowRight size={18} />
            </Link>

            <a href="#features" className="secondary-btn">
              Explore Features
            </a>
          </div>

          <div className="hero-trust">
            <ShieldCheck size={17} />
            <span>Designed exclusively for the RBU student community</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="preview-window">
            <div className="preview-header">
              <div className="preview-dots">
                <span></span><span></span><span></span>
              </div>
              <span>SmartPYQ Dashboard</span>
              <GraduationCap size={19} />
            </div>

            <div className="preview-body">
              <div className="welcome-text">
                <span className="small-label">YOUR ACADEMIC SPACE</span>
                <h3>Prepare smarter.</h3>
                <p>Everything you need, in one place.</p>
              </div>

              <div className="preview-search">
                <Search size={18} />
                <span>Search subjects, papers or topics...</span>
              </div>

              <div className="preview-cards">
                <div className="mini-card">
                  <div className="mini-icon blue"><FileText size={20} /></div>
                  <div>
                    <h4>PYQ Library</h4>
                    <p>Browse question papers</p>
                  </div>
                </div>

                <div className="mini-card">
                  <div className="mini-icon purple"><BrainCircuit size={20} /></div>
                  <div>
                    <h4>AI Assistant</h4>
                    <p>Get subject-wise help</p>
                  </div>
                </div>

                <div className="mini-card">
                  <div className="mini-icon green"><BarChart3 size={20} /></div>
                  <div>
                    <h4>Exam Insights</h4>
                    <p>Discover question trends</p>
                  </div>
                </div>
              </div>

              <div className="preview-footer">
                <Sparkles size={16} />
                <span>Your preparation, powered by AI.</span>
              </div>
            </div>
          </div>

          <div className="floating-tag tag-top">
            <CheckCircle2 size={17} /> Organized PYQs
          </div>

          <div className="floating-tag tag-bottom">
            <BrainCircuit size={18} /> AI-powered learning
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section" id="features">
        <div className="section-heading">
          <span className="eyebrow">WHAT MAKES US DIFFERENT</span>
          <h2>Everything you need to prepare better.</h2>
          <p>Less time searching. More time understanding.</p>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon blue"><BookOpen size={24} /></div>
            <h3>Complete PYQ Library</h3>
            <p>
              Browse previous year question papers organized by department,
              semester, subject and year.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon purple"><BrainCircuit size={24} /></div>
            <h3>AI Study Assistant</h3>
            <p>
              Ask questions and get answers based on your subject's actual
              question papers and syllabus.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon green"><BarChart3 size={24} /></div>
            <h3>Exam Pattern Insights</h3>
            <p>
              Explore repeated questions, important topics and historical
              examination trends.
            </p>
          </div>
        </div>
      </section>

      {/* AI ASSISTANT */}
      <section className="ai-section" id="assistant">
        <div className="ai-content">
          <div className="ai-label">
            <Sparkles size={15} /> SMARTER EXAM PREPARATION
          </div>

          <h2>
            Meet your personal<br />
            <span>AI Study Assistant.</span>
          </h2>

          <p>
            No more manually searching hundreds of PDFs.
            Ask your subject-specific AI assistant to find
            questions, analyze patterns and explain concepts.
          </p>

          <ul className="ai-benefits">
            <li><CheckCircle2 /> Unit-wise question extraction</li>
            <li><CheckCircle2 /> Topic-based semantic search</li>
            <li><CheckCircle2 /> Repeated question analysis</li>
            <li><CheckCircle2 /> Exam trend &amp; pattern analysis</li>
          </ul>

          <Link to="/assistant" className="ai-button">
            Discover AI Features <ArrowRight size={17} />
          </Link>
        </div>

        <div className="chat-preview">
          <div className="chat-top">
            <div className="chat-avatar"><BrainCircuit size={21} /></div>
            <div>
              <h4>SmartPYQ AI</h4>
              <span><i></i> Subject assistant</span>
            </div>
          </div>

          <div className="chat-messages">
            <div className="user-message">
              Find frequently repeated questions from Unit 3.
            </div>

            <div className="ai-message">
              <div className="ai-message-heading">
                <Sparkles size={15} /> Sample analysis
              </div>

              Here are examples of how your assistant will present
              questions found in available previous year papers:

              <div className="question-result">
                <span>QUESTION 01</span>
                <strong>Explain the working principle of SVM.</strong>
                <small>Example: 2024 and 2025 papers</small>
              </div>

              <div className="question-result">
                <span>QUESTION 02</span>
                <strong>Explain the concept of kernel functions.</strong>
                <small>Example: 2023 and 2025 papers</small>
              </div>
            </div>
          </div>

          <div className="chat-input">
            <span>Ask anything about your subject...</span>
            <div><ArrowRight size={17} /></div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="steps-section" id="how-it-works">
        <div className="section-heading">
          <span className="eyebrow">SIMPLE AND SMART</span>
          <h2>Get started in three steps.</h2>
          <p>Your exam preparation journey starts here.</p>
        </div>

        <div className="steps-grid">
          <div className="step">
            <div className="step-number">01</div>
            <h3>Sign in</h3>
            <p>Access SmartPYQ using your authorized RBU student email.</p>
          </div>

          <div className="step">
            <div className="step-number">02</div>
            <h3>Select your subject</h3>
            <p>Choose your department, semester and subject.</p>
          </div>

          <div className="step">
            <div className="step-number">03</div>
            <h3>Study smarter</h3>
            <p>Explore PYQs and use AI-powered study features.</p>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="cta-section">
        <div>
          <span className="eyebrow">YOUR NEXT EXAM STARTS HERE</span>
          <h2>Prepare smarter. Not harder.</h2>
          <p>Make every study session count with SmartPYQ.</p>
        </div>

        <Link to="/login" className="primary-btn large-btn">
          Get Started <ArrowRight size={18} />
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <Link to="/" className="logo footer-logo">
          <div className="logo-icon"><BookOpen size={21} /></div>
          <span>Smart<span className="logo-highlight">PYQ</span></span>
        </Link>

        <p>Made for smarter learning at RBU.</p>
        <span className="copyright">
          © 2026 SmartPYQ. All rights reserved.
        </span>
      </footer>

    </div>
  );
}

export default LandingPage;
