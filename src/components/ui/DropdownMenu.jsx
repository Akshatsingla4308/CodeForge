import React, { useEffect, useRef, useState } from "react";

export const DropdownMenu = ({
  trigger,
  align = "right",
  width = 224,
  children,
  className = ""
}) => {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div className={`cf-profile-wrap ${className}`.trim()} ref={wrapRef}>
      {trigger({ open, toggle: () => setOpen((p) => !p), close: () => setOpen(false) })}
      {open && (
        <div
          className="cf-profile-menu"
          style={{ width: `${width}px`, ...(align === "left" ? { left: 0, right: "auto" } : {}) }}
          role="menu"
        >
          {typeof children === "function" ? children({ close: () => setOpen(false) }) : children}
        </div>
      )}
    </div>
  );
};
