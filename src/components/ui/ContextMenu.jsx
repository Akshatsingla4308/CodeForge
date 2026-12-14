import React, { useEffect, useRef } from "react";

export const ContextMenu = ({ x, y, isOpen, onClose, items = [] }) => {
  const menuRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    const onPointerDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        onClose?.();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !items.length) return null;

  const safeX = typeof window !== "undefined" ? Math.min(x, window.innerWidth - 210) : x;
  const safeY = typeof window !== "undefined" ? Math.min(y, window.innerHeight - 200) : y;

  return (
    <div
      ref={menuRef}
      role="menu"
      className="cf-context-menu"
      style={{ top: `${Math.max(8, safeY)}px`, left: `${Math.max(8, safeX)}px` }}
    >
      {items.map((item, idx) => {
        if (item.divider) {
          return <div key={`div-${idx}`} className="cf-menu-divider" />;
        }
        const Icon = item.icon;
        return (
          <button
            key={item.id || idx}
            type="button"
            role="menuitem"
            className={`cf-profile-menu-item ${item.danger ? "is-danger" : ""}`}
            onClick={() => {
              item.onClick?.();
              onClose?.();
            }}
          >
            {Icon && <Icon size={14} aria-hidden="true" />}
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};
