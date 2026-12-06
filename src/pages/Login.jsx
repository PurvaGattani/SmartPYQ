import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import {
  BookOpen,
  GraduationCap,
  Mail,
  LockKeyhole,
  ArrowRight,
  ShieldCheck,
  Eye,
  EyeOff,
  AlertCircle
} from "lucide-react";

import {
  ALLOWED_EMAIL_DOMAINS,
  getSession,
  saveSession,
  validateRbuEmail
} from "../utils/authSession";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const location = useLocation();
  const redirectTarget = location.state?.from || "/dashboard";

  useEffect(() => {
    if (getSession()) {
      navigate(redirectTarget, { replace: true });
    }
  }, [navigate, redirectTarget]);

  const appendDomain = (domain) => {
    setError("");
    const base = email.trim().split("@")[0];
    setEmail(base ? `${base}@${domain}` : `@${domain}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const check = validateRbuEmail(email);
    if (!check.valid) {
      setError(check.error);
      return;
    }

    if (password.trim().length < 4) {
      setError("Please enter a password of at least 4 characters.");
      return;
    }

    saveSession(check.email);
    navigate(redirectTarget, { replace: true });
  };

  return (
    <div className="login-page">
      <nav className="login-navbar">
        <Link to="/" className="login-brand">
          <div className="login-brand-icon">
            <BookOpen size={23} />
          </div>
          <span>Smart<span>PYQ</span></span>
        </Link>
        <Link to="/" className="back-home">Back to Home</Link>
      </nav>

      <main className="login-main">
        <section className="login-card">
          <div className="login-icon">
            <GraduationCap size={30} />
          </div>

          <p className="login-eyebrow">WELCOME TO SMARTPYQ</p>
          <h1>Welcome back!</h1>
          <p className="login-subtitle">
            Sign in with your RBU email to access question papers and your AI study assistant.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="email">Official RBU Email</label>
            <div className="login-input-wrap">
              <Mail size={19} />
              <input
                id="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="your.name@rbunagpur.in"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError("");
                }}
                required
              />
            </div>

            <div className="domain-chips">
              {ALLOWED_EMAIL_DOMAINS.map((domain) => (
                <button
                  key={domain}
                  type="button"
                  className="domain-chip"
                  onClick={() => appendDomain(domain)}
                >
                  + @{domain}
                </button>
              ))}
            </div>

            <label htmlFor="password">Password</label>
            <div className="login-input-wrap">
              <LockKeyhole size={19} />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError("");
                }}
                required
              />
              <button
                type="button"
                className="password-toggle"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {error && (
              <div className="login-error" role="alert">
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            )}

            <button type="submit" className="login-submit">
              Sign In <ArrowRight size={18} />
            </button>
          </form>

          <div className="login-security">
            <ShieldCheck size={17} />
            <span>Accepted domains: @rbunagpur.in &amp; @rknec.edu</span>
          </div>

          <p className="login-note">
            Client-side institutional email check active. Full backend authentication &amp; role security will be connected in Phase 6.
          </p>
        </section>

        <p className="login-footer">
          © 2026 SmartPYQ. Built for smarter learning at RBU.
        </p>
      </main>
    </div>
  );
}

export default Login;
