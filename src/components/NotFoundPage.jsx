import React from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowLeft, Home } from "lucide-react";
import { useAuth } from "../hooks/useAuth";

export const NotFoundPage = () => {
  const { user } = useAuth();

  return (
    <div className="auth-page-container">
      <div className="auth-card" style={{ textAlign: "center", maxWidth: "480px" }}>
        <div className="feature-icon-wrapper" style={{ margin: "0 auto 1.25rem", width: "56px", height: "56px" }}>
          <AlertTriangle size={28} />
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "var(--orange-400)", fontWeight: 700, marginBottom: "0.4rem" }}>
          ERROR 404
        </div>
        <h1 className="auth-title" style={{ marginBottom: "0.6rem" }}>
          Page Not Found
        </h1>
        <p className="auth-subtitle" style={{ marginBottom: "1.75rem" }}>
          The route you requested does not exist on CodeForge. Check the URL or navigate back to your workspace.
        </p>
        <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link to={user ? "/dashboard" : "/"} className="btn-primary" style={{ textDecoration: "none" }}>
            <Home size={16} />
            {user ? "Back to Dashboard" : "Back to Home"}
          </Link>
          <Link to="/practice" className="btn-secondary" style={{ textDecoration: "none" }}>
            <ArrowLeft size={16} />
            Browse Practice
          </Link>
        </div>
      </div>
    </div>
  );
};
