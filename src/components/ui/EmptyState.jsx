import React from "react";
import { Link } from "react-router-dom";
import { Terminal } from "lucide-react";

export const EmptyState = ({
  icon: Icon = Terminal,
  title = "Nothing here yet",
  description = "",
  actionLabel = "",
  actionTo = "",
  onAction = null
}) => {
  return (
    <div className="dashboard-empty-state">
      <div className="feature-icon-wrapper" style={{ marginBottom: "0.85rem" }}>
        <Icon size={22} />
      </div>
      <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#fff" }}>{title}</h3>
      {description && (
        <p style={{ fontSize: "0.86rem", color: "var(--text-muted)", marginTop: "0.35rem", textAlign: "center", maxWidth: "400px" }}>
          {description}
        </p>
      )}
      {actionLabel && actionTo && (
        <Link to={actionTo} className="btn-primary" style={{ marginTop: "1rem", fontSize: "0.86rem", textDecoration: "none" }}>
          {actionLabel}
        </Link>
      )}
      {actionLabel && onAction && !actionTo && (
        <button type="button" className="btn-primary" onClick={onAction} style={{ marginTop: "1rem", fontSize: "0.86rem" }}>
          {actionLabel}
        </button>
      )}
    </div>
  );
};
