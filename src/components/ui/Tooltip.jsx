import React, { useEffect, useId, useState } from "react";

export const Tooltip = ({ content, children, side = "bottom" }) => {
  const tipId = useId();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (!content) return children;

  return (
    <span
      className="cf-tooltip-wrap"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      <span aria-describedby={open ? tipId : undefined} style={{ display: "inline-flex", alignItems: "center" }}>
        {children}
      </span>
      {open && (
        <span id={tipId} role="tooltip" className={`cf-tooltip-box is-${side}`}>
          {content}
        </span>
      )}
    </span>
  );
};
