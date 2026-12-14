import React from "react";

export const Badge = ({ children, tone = "neutral", className = "" }) => {
  const toneClass =
    tone === "easy" || tone === "success"
      ? "badge-easy"
      : tone === "medium" || tone === "warning"
      ? "badge-medium"
      : tone === "hard" || tone === "danger"
      ? "badge-hard"
      : tone === "accent"
      ? "badge-accent"
      : tone === "lang"
      ? "badge-lang"
      : "badge-soon";

  return <span className={`badge ${toneClass} ${className}`.trim()}>{children}</span>;
};
