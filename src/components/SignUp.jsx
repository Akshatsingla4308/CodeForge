import React, { useState } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { Lock, Mail, User, Hash, GraduationCap, AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useAppStore } from "../store/useAppStore";
import { Input, Select } from "./ui/Input";
import { Button } from "./ui/Button";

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
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }
    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }
    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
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
          addToast("Check your email to confirm your account", "info");
        } else {
          addToast("Account created", "success");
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
          <h1 className="auth-title">Create your account</h1>
          <p className="auth-subtitle">
            Save solutions, track topic progress, and take timed practice tests.
          </p>
        </div>

        {serverError && (
          <div className="auth-error-alert" role="alert">
            <AlertCircle size={15} style={{ flexShrink: 0 }} />
            <span>{serverError}</span>
          </div>
        )}

        {infoMessage && (
          <div className="auth-success-alert" role="status">
            <CheckCircle2 size={15} style={{ flexShrink: 0 }} />
            <span>{infoMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <Input
            id="reg-name"
            type="text"
            label="Full Name"
            icon={User}
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
            }}
            error={errors.name}
            autoComplete="name"
            required
          />

          <div className="cf-auth-two-col">
            <Input
              id="reg-roll"
              type="text"
              label="Roll Number (Optional)"
              icon={Hash}
              placeholder="e.g. 2510990101"
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
            />

            <Select
              id="reg-sem"
              label="Semester"
              icon={GraduationCap}
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
            >
              <option value="1st Semester">1st Semester</option>
              <option value="2nd Semester">2nd Semester</option>
              <option value="3rd Semester">3rd Semester</option>
              <option value="4th Semester">4th Semester</option>
              <option value="5th Semester">5th Semester</option>
              <option value="6th Semester">6th Semester</option>
              <option value="7th Semester">7th Semester</option>
              <option value="8th Semester">8th Semester</option>
            </Select>
          </div>

          <Input
            id="reg-email"
            type="email"
            label="Email Address"
            icon={Mail}
            placeholder="you@example.edu"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
            }}
            error={errors.email}
            autoComplete="email"
            required
          />

          <Input
            id="reg-password"
            type="password"
            label="Password"
            icon={Lock}
            showPasswordToggle
            placeholder="At least 6 characters"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors((prev) => ({ ...prev, password: "" }));
            }}
            error={errors.password}
            autoComplete="new-password"
            required
          />

          <Input
            id="reg-confirm"
            type="password"
            label="Confirm Password"
            icon={Lock}
            showPasswordToggle
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              if (errors.confirmPassword) setErrors((prev) => ({ ...prev, confirmPassword: "" }));
            }}
            error={errors.confirmPassword}
            autoComplete="new-password"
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
            <span>{isSubmitting ? "Creating Account..." : "Create Account"}</span>
            <ArrowRight size={15} />
          </Button>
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
