import React, { useId, useState } from "react";

export const Tooltip = ({ content, children, side = "bottom" }) => {
  const tipId = useId();
  const [open, setOpen] = useState(false);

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
