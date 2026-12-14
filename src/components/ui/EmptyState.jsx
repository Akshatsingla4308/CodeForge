import React from "react";
import { Link } from "react-router-dom";
import { Code2 } from "lucide-react";
import { Button } from "./Button";

export const EmptyState = ({
  icon: Icon = Code2,
  title = "Nothing here yet",
  description = "",
  actionLabel = "",
  actionTo = "",
  onAction = null
}) => {
  return (
    <div className="cf-empty-state">
      <div className="cf-empty-icon">
        <Icon size={18} aria-hidden="true" />
      </div>
      <h3 className="cf-empty-title">{title}</h3>
      {description && <p className="cf-empty-desc">{description}</p>}
      {actionLabel && actionTo && (
        <Link to={actionTo} className="btn-secondary cf-btn-sm" style={{ marginTop: "0.85rem" }}>
          {actionLabel}
        </Link>
      )}
      {actionLabel && onAction && !actionTo && (
        <Button
          variant="secondary"
          size="sm"
          onClick={onAction}
          style={{ marginTop: "0.85rem" }}
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
};
