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
  const menuRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (!menuRef.current) return;
      const items = [...menuRef.current.querySelectorAll('[role="menuitem"]:not([disabled])')];
      if (!items.length) return;
      const activeIndex = items.indexOf(document.activeElement);
      if (e.key === "ArrowDown") {
        e.preventDefault();
        items[(activeIndex + 1) % items.length].focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        items[(activeIndex - 1 + items.length) % items.length].focus();
      } else if (e.key === "Home") {
        e.preventDefault();
        items[0].focus();
      } else if (e.key === "End") {
        e.preventDefault();
        items[items.length - 1].focus();
      }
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
          ref={menuRef}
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
