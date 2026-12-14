import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export const ProtectedRoute = ({ children }) => {
  const { user, authLoading } = useAuth();
  const location = useLocation();

  if (authLoading) {
    return (
      <div className="auth-page-container" role="status" aria-label="Checking session">
        <div className="auth-card" style={{ textAlign: "center", padding: "2.5rem" }}>
          <div className="spinner-ring" style={{ margin: "0 auto 1rem" }} />
          <p style={{ color: "var(--text-muted)", fontSize: "0.92rem" }}>
            Verifying your CodeForge session...
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname + location.search }} replace />;
  }

  return children;
};
