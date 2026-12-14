import React, { useState } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { Terminal, Lock, Mail, User, Hash, AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useAppStore } from "../store/useAppStore";

export const SignUp = () => {
  const navigate = useNavigate();
  const { user, signup } = useAuth();
  const addToast = useAppStore((s) => s.addToast);

  const [name, setName] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [semester, setSemester] = useState("3rd Semester");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [infoMessage, setInfoMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const validate = () => {
    const newErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      newErrors.name = "Full name must be at least 2 characters.";
    }
    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 6) {
      newErrors.password = "Password must contain at least 6 characters.";
    }
    if (!confirmPassword) {
      newErrors.confirmPassword = "Confirm password is required.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    setInfoMessage("");

    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    try {
      const result = await signup({ name, email, password, rollNumber, semester });
      if (result.success) {
        if (result.requiresEmailConfirmation) {
          setInfoMessage(result.message);
          addToast("Check your email to confirm registration", "info");
        } else {
          addToast("Welcome to CodeForge! Account created.", "success");
          navigate("/dashboard", { replace: true });
        }
      } else {
        setServerError(result.message || "Failed to create account.");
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
          <h1 className="auth-title">Create Student Account</h1>
          <p className="auth-subtitle">
            Register to track your topic progress, coding submissions, and practice test scores.
          </p>
        </div>

        {serverError && (
          <div className="auth-error-alert" role="alert">
            <AlertCircle size={16} />
            <span>{serverError}</span>
          </div>
        )}

        {infoMessage && (
          <div className="auth-success-alert" role="status">
            <CheckCircle2 size={16} />
            <span>{infoMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <div className="form-group">
            <label htmlFor="reg-name" className="form-label">Full Name</label>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <input
                id="reg-name"
                type="text"
                className="form-input"
                style={{ width: "100%", paddingLeft: "2.5rem" }}
                placeholder="e.g. Akshat Singla"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
                }}
                autoComplete="name"
                required
              />
              <User size={16} style={{ position: "absolute", left: "0.85rem", color: "var(--text-dim)" }} />
            </div>
            {errors.name && <span className="field-error-text">{errors.name}</span>}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
            <div className="form-group">
              <label htmlFor="reg-roll" className="form-label">Roll Number (Optional)</label>
              <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
                <input
                  id="reg-roll"
                  type="text"
                  className="form-input"
                  style={{ width: "100%", paddingLeft: "2.35rem" }}
                  placeholder="251099xxxx"
                  value={rollNumber}
                  onChange={(e) => setRollNumber(e.target.value)}
                />
                <Hash size={15} style={{ position: "absolute", left: "0.8rem", color: "var(--text-dim)" }} />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="reg-sem" className="form-label">Semester</label>
              <select
                id="reg-sem"
                className="form-select"
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
              >
                <option value="2nd Semester">2nd Semester</option>
                <option value="3rd Semester">3rd Semester</option>
                <option value="4th Semester">4th Semester</option>
                <option value="5th Semester">5th Semester</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="reg-email" className="form-label">Email Address</label>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <input
                id="reg-email"
                type="email"
                className="form-input"
                style={{ width: "100%", paddingLeft: "2.5rem" }}
                placeholder="you@chitkara.edu.in"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
                }}
                autoComplete="email"
                required
              />
              <Mail size={16} style={{ position: "absolute", left: "0.85rem", color: "var(--text-dim)" }} />
            </div>
            {errors.email && <span className="field-error-text">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="reg-password" className="form-label">Password</label>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <input
                id="reg-password"
                type="password"
                className="form-input"
                style={{ width: "100%", paddingLeft: "2.5rem" }}
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors((prev) => ({ ...prev, password: "" }));
                }}
                autoComplete="new-password"
                required
              />
              <Lock size={16} style={{ position: "absolute", left: "0.85rem", color: "var(--text-dim)" }} />
            </div>
            {errors.password && <span className="field-error-text">{errors.password}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="reg-confirm" className="form-label">Confirm Password</label>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <input
                id="reg-confirm"
                type="password"
                className="form-input"
                style={{ width: "100%", paddingLeft: "2.5rem" }}
                placeholder="Re-enter password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (errors.confirmPassword) setErrors((prev) => ({ ...prev, confirmPassword: "" }));
                }}
                autoComplete="new-password"
                required
              />
              <Lock size={16} style={{ position: "absolute", left: "0.85rem", color: "var(--text-dim)" }} />
            </div>
            {errors.confirmPassword && <span className="field-error-text">{errors.confirmPassword}</span>}
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{ width: "100%", padding: "0.75rem", marginTop: "0.5rem" }}
            disabled={isSubmitting}
          >
            <span>{isSubmitting ? "Creating Account..." : "Create Account"}</span>
            <ArrowRight size={16} />
          </button>
        </form>

        <div className="auth-footer-link">
          Already have an account?{" "}
          <Link to="/login" className="auth-accent-link">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};
