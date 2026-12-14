import React, { useState } from "react";
import { Link, useNavigate, Navigate, useLocation } from "react-router-dom";
import { Lock, Mail, AlertCircle, ArrowRight } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useAppStore } from "../store/useAppStore";
import { Input } from "./ui/Input";
import { Button } from "./ui/Button";

export const SignIn = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, login } = useAuth();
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
        addToast("Welcome back to CodeForge", "success");
        navigate(redirectTo, { replace: true });
      } else {
        setErrorMessage(result.message || "Invalid email or password.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-title">Sign in to CodeForge</h1>
          <p className="auth-subtitle">
            Continue practicing problems and tracking your test scores.
          </p>
        </div>

        {errorMessage && (
          <div className="auth-error-alert" role="alert">
            <AlertCircle size={15} style={{ flexShrink: 0 }} />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <Input
            id="login-email"
            type="email"
            label="Email Address"
            icon={Mail}
            placeholder="you@example.edu"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrorMessage("");
              if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: "" }));
            }}
            error={fieldErrors.email}
            autoComplete="email"
            required
          />

          <Input
            id="login-password"
            type="password"
            label="Password"
            icon={Lock}
            showPasswordToggle
            placeholder="Enter your password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setErrorMessage("");
              if (fieldErrors.password) setFieldErrors((p) => ({ ...p, password: "" }));
            }}
            error={fieldErrors.password}
            autoComplete="current-password"
            required
          />

          <Button
            type="submit"
            variant="primary"
            fullWidth
            size="lg"
            loading={isSubmitting}
            style={{ marginTop: "0.25rem" }}
          >
            <span>{isSubmitting ? "Signing In..." : "Sign In"}</span>
            <ArrowRight size={15} />
          </Button>
        </form>

        <div className="auth-footer-link">
          New to CodeForge?{" "}
          <Link to="/register" className="auth-accent-link">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
};
