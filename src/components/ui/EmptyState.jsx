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
      <div className="feature-icon-wrapper" style={{ color: "var(--text-muted)", marginBottom: "0.75rem" }}>
        <Icon size={18} />
      </div>
      <h3 style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--text-main)" }}>{title}</h3>
      {description && (
        <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "0.3rem", maxWidth: "380px" }}>
          {description}
        </p>
      )}
      {actionLabel && actionTo && (
        <Link to={actionTo} className="btn-primary" style={{ marginTop: "0.9rem", fontSize: "0.82rem" }}>
          {actionLabel}
        </Link>
      )}
      {actionLabel && onAction && !actionTo && (
        <button type="button" className="btn-primary" onClick={onAction} style={{ marginTop: "0.9rem", fontSize: "0.82rem" }}>
          {actionLabel}
        </button>
      )}
    </div>
  );
};
