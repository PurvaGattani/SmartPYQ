import { useState } from "react";
import {
  BookOpen,
  BrainCircuit,
  FileText,
  GraduationCap,
  TrendingUp,
  ArrowRight,
  LayoutDashboard,
  Settings,
  LogOut,
  Palette,
  Menu,
  X,
  Building2,
  Pencil,
  Check
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import { DEMO_DEPARTMENTS, DEMO_PAPERS } from "../data/demoPapers";
import {
  clearSession,
  getAcademicProfile,
  getSession,
  saveAcademicProfile
} from "../utils/authSession";
import "./Dashboard.css";

function getSavedChatCount() {
  try {
    const raw = localStorage.getItem("smartpyq-chats");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.length : 0;
  } catch {
    return 0;
  }
}

function Dashboard() {
  const navigate = useNavigate();
  const session = getSession();
  const [profile, setProfile] = useState(() => getAcademicProfile());
  const [editingProfile, setEditingProfile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const uniqueSubjects = new Set(DEMO_PAPERS.map((paper) => paper.subject)).size;
  const totalPapers = DEMO_PAPERS.length;
  const totalDepartments = DEMO_DEPARTMENTS.length;
  const savedChats = getSavedChatCount();

  const handleLogout = () => {
    clearSession();
    navigate("/login", { replace: true });
  };

  const handleProfileChange = (field, value) => {
    const updated = saveAcademicProfile({ [field]: value });
    setProfile(updated);
  };

  const displayName = session?.name || "Student";
  const displayInitials = session?.initials || "ST";
  const displayEmail = session?.email || "RBU Student";

  return (
    <div className="dashboard">
      {mobileMenuOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${mobileMenuOpen ? "open" : ""}`}>
        <div className="sidebar-top-row">
          <div className="sidebar-logo">
            <div className="logo-icon">
              <GraduationCap size={25} />
            </div>
            <span>Smart<span className="logo-highlight">PYQ</span></span>
          </div>

          <button
            type="button"
            className="sidebar-close-btn"
            aria-label="Close navigation menu"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-menu">
          <p className="menu-label">MENU</p>

          <Link
            to="/dashboard"
            className="menu-item active"
            onClick={() => setMobileMenuOpen(false)}
          >
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <Link
            to="/library"
            className="menu-item"
            onClick={() => setMobileMenuOpen(false)}
          >
            <BookOpen size={19} />
            PYQ Library
          </Link>

          <Link
            to="/assistant"
            className="menu-item"
            onClick={() => setMobileMenuOpen(false)}
          >
            <BrainCircuit size={19} />
            AI Assistant
          </Link>

          <Link
            to="/assistant"
            className="menu-item"
            onClick={() => setMobileMenuOpen(false)}
          >
            <TrendingUp size={19} />
            Exam Trends &amp; AI
          </Link>

          <p className="menu-label settings-label">PREFERENCES</p>

          <Link
            to="/settings"
            className="menu-item"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Settings size={19} />
            Appearance Settings
          </Link>
        </div>

        <div className="sidebar-bottom">
          <div className="profile-avatar">{displayInitials}</div>

          <div className="profile-info">
            <strong>{displayName}</strong>
            <span title={displayEmail}>{displayEmail}</span>
          </div>

          <button
            type="button"
            className="logout-btn"
            title="Sign out"
            aria-label="Sign out"
            onClick={handleLogout}
          >
            <LogOut size={18} />
          </button>
        </div>
      </aside>

      {/* Main Dashboard */}
      <main className="dashboard-main">
        <header className="dashboard-header">
          <div className="header-left">
            <button
              type="button"
              className="mobile-nav-toggle"
              aria-label="Open navigation menu"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu size={20} />
            </button>
            <div>
              <p className="breadcrumb">Pages / Dashboard</p>
              <h2>Dashboard</h2>
            </div>
          </div>

          <div className="header-right">
            <Link to="/settings" className="theme-shortcut">
              <Palette size={18} />
              <span className="theme-shortcut-label">Customize Theme</span>
            </Link>

            <span className="student-badge">
              <GraduationCap size={16} />
              Student Portal
            </span>

            <div className="header-avatar" title={displayEmail}>
              {displayInitials}
            </div>
          </div>
        </header>

        {/* Welcome Banner */}
        <section className="welcome-section">
          <div>
            <p className="welcome-tag">YOUR LEARNING SPACE</p>

            <h1>Welcome back, {displayName}!</h1>

            <p>
              Ready to make your exam preparation smarter? Browse papers or ask the AI assistant.
            </p>
          </div>

          <div className="welcome-icon">
            <GraduationCap size={65} />
          </div>
        </section>

        {/* Statistics */}
        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple">
              <BookOpen size={22} />
            </div>
            <p>Demo Subjects</p>
            <h2>{uniqueSubjects}</h2>
            <span>Sample subjects in Library</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">
              <FileText size={22} />
            </div>
            <p>Demo Papers</p>
            <h2>{totalPapers}</h2>
            <span>Sample records (real PDFs pending)</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <Building2 size={22} />
            </div>
            <p>Supported Branches</p>
            <h2>{totalDepartments}</h2>
            <span>B.Tech, BCA, MCA, MBA, M.Tech</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">
              <BrainCircuit size={22} />
            </div>
            <p>Saved AI Chats</p>
            <h2>{savedChats}</h2>
            <span>Stored locally in your browser</span>
          </div>
        </section>

        {/* Quick Access */}
        <section className="dashboard-section">
          <div className="section-heading">
            <div>
              <h2>Quick Access</h2>
              <p>Everything you need to prepare for exams.</p>
            </div>
          </div>

          <div className="quick-access-grid">
            <div className="access-card library-card">
              <div className="access-icon">
                <BookOpen size={27} />
              </div>

              <h3>PYQ Library</h3>

              <p>
                Find previous year question papers, browse subjects,
                and prepare with exam-focused resources.
              </p>

              <Link to="/library" className="access-button">
                Explore Library
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="access-card ai-card">
              <div className="access-icon">
                <BrainCircuit size={27} />
              </div>

              <h3>AI Study Assistant</h3>

              <p>
                Ask questions, understand difficult topics,
                and get help with your exam preparation using local Ollama.
              </p>

              <Link to="/assistant" className="access-button">
                Open AI Assistant
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* Academic Details */}
        <section className="dashboard-section">
          <div className="section-heading">
            <div>
              <h2>Your Academic Details</h2>
              <p>Customize your RBU programme, department, and semester.</p>
            </div>

            <button
              type="button"
              className="edit-profile-btn"
              onClick={() => setEditingProfile((prev) => !prev)}
            >
              {editingProfile ? (
                <>
                  <Check size={15} /> Done
                </>
              ) : (
                <>
                  <Pencil size={15} /> Edit Profile
                </>
              )}
            </button>
          </div>

          <div className="academic-card">
            <div className="academic-item">
              <span>University</span>
              <strong>{profile.university}</strong>
            </div>

            <div className="academic-item">
              <span>Course</span>
              {editingProfile ? (
                <select
                  value={profile.course}
                  onChange={(e) => handleProfileChange("course", e.target.value)}
                >
                  <option value="B.Tech">B.Tech</option>
                  <option value="BCA">BCA</option>
                  <option value="MCA">MCA</option>
                  <option value="MBA">MBA</option>
                  <option value="M.Tech">M.Tech</option>
                </select>
              ) : (
                <strong>{profile.course}</strong>
              )}
            </div>

            <div className="academic-item">
              <span>Department</span>
              {editingProfile ? (
                <select
                  value={profile.department}
                  onChange={(e) => handleProfileChange("department", e.target.value)}
                >
                  {DEMO_DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              ) : (
                <strong>{profile.department}</strong>
              )}
            </div>

            <div className="academic-item">
              <span>Semester</span>
              {editingProfile ? (
                <select
                  value={profile.semester}
                  onChange={(e) => handleProfileChange("semester", e.target.value)}
                >
                  <option value="Not set">Not set</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                    <option key={sem} value={`Semester ${sem}`}>
                      Semester {sem}
                    </option>
                  ))}
                </select>
              ) : (
                <strong>{profile.semester}</strong>
              )}
            </div>
          </div>
        </section>

        <footer className="dashboard-footer">
          SmartPYQ © 2026 · Made for RBU Students
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;
