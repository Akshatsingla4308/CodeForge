import React, { useState } from "react";
import { Link, useNavigate, Navigate, useLocation } from "react-router-dom";
import { Terminal, Lock, Mail, AlertCircle, ArrowRight, Database } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useAppStore } from "../store/useAppStore";

export const SignIn = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, login, isSupabaseConfigured } = useAuth();
  const addToast = useAppStore((s) => s.addToast);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const redirectTo = location.state?.from || "/dashboard";

  if (user) {
    return <Navigate to={redirectTo} replace />;
  }

  const validate = () => {
    const errs = {};
    if (!email.trim()) errs.email = "Email address is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = "Enter a valid email address.";
    }
    if (!password) errs.password = "Password is required.";
    else if (password.length < 6) errs.password = "Password must be at least 6 characters.";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);
    try {
      const result = await login(email, password);
      if (result.success) {
        addToast("Signed in to CodeForge successfully", "success");
        navigate(redirectTo, { replace: true });
      } else {
        setErrorMessage(result.message || "Invalid credentials.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card">
        <div className="auth-header">
          <Link to="/" className="nav-brand" style={{ justifyContent: "center", marginBottom: "1.25rem" }}>
            <div className="logo-badge">
              <Terminal size={20} strokeWidth={2.5} />
            </div>
            <div className="brand-title">
              Code<span>Forge</span>
            </div>
          </Link>
          <h1 className="auth-title">Sign In</h1>
          <p className="auth-subtitle">
            Access your Chitkara-style Java workspace, progress dashboard, and practice tests.
          </p>
        </div>

        {!isSupabaseConfigured && (
          <div className="demo-credentials-banner" role="note">
            <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", color: "var(--orange-400)", fontWeight: 700, fontSize: "0.8rem", marginBottom: "0.25rem" }}>
              <Database size={14} />
              <span>Local Evaluation Preview Mode</span>
            </div>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: 1.45 }}>
              Supabase credentials are not configured in <code>.env</code>. Create a student account via{" "}
              <Link to="/register" className="auth-accent-link">Register</Link> or connect Supabase to sign in with cloud Auth.
            </p>
          </div>
        )}

        {errorMessage && (
          <div className="auth-error-alert" role="alert">
            <AlertCircle size={16} />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <div className="form-group">
            <label htmlFor="login-email" className="form-label">Email Address</label>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <input
                id="login-email"
                type="email"
                className="form-input"
                style={{ width: "100%", paddingLeft: "2.5rem" }}
                placeholder="student@chitkara.edu.in"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrorMessage("");
                  if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: "" }));
                }}
                autoComplete="email"
                required
              />
              <Mail size={16} style={{ position: "absolute", left: "0.85rem", color: "var(--text-dim)" }} />
            </div>
            {fieldErrors.email && <span className="field-error-text">{fieldErrors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="login-password" className="form-label">Password</label>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <input
                id="login-password"
                type="password"
                className="form-input"
                style={{ width: "100%", paddingLeft: "2.5rem" }}
                placeholder="Enter password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrorMessage("");
                  if (fieldErrors.password) setFieldErrors((p) => ({ ...p, password: "" }));
                }}
                autoComplete="current-password"
                required
              />
              <Lock size={16} style={{ position: "absolute", left: "0.85rem", color: "var(--text-dim)" }} />
            </div>
            {fieldErrors.password && <span className="field-error-text">{fieldErrors.password}</span>}
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{ width: "100%", padding: "0.75rem", marginTop: "0.5rem" }}
            disabled={isSubmitting}
          >
            <span>{isSubmitting ? "Signing In..." : "Sign In"}</span>
            <ArrowRight size={16} />
          </button>
        </form>

        <div className="auth-footer-link">
          Don't have an account?{" "}
          <Link to="/register" className="auth-accent-link">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
};
