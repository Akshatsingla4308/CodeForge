import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";
import { useAuth } from "../hooks/useAuth";

export const NotFoundPage = () => {
  const { user } = useAuth();

  return (
    <div className="auth-page-container">
      <div className="auth-card" style={{ textAlign: "center", maxWidth: "440px" }}>
        <div className="cf-404-code">404</div>
        <h1 className="auth-title" style={{ marginTop: "0.4rem" }}>
          Page not found
        </h1>
        <p className="auth-subtitle" style={{ marginBottom: "1.5rem" }}>
          The page you are looking for does not exist or has moved.
        </p>
        <div style={{ display: "flex", gap: "0.65rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link to={user ? "/dashboard" : "/"} className="btn-primary">
            <Home size={15} />
            <span>{user ? "Back to Dashboard" : "Back to Home"}</span>
          </Link>
          <Link to="/practice" className="btn-secondary">
            <ArrowLeft size={15} />
            <span>Browse Practice</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
