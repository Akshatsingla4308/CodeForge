import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export const ContextMenu = ({ x, y, isOpen, onClose, items = [] }) => {
  const menuRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose?.();
        return;
      }
      if (!menuRef.current) return;
      const menuItems = [...menuRef.current.querySelectorAll('[role="menuitem"]:not([disabled])')];
      if (!menuItems.length) return;
      const idx = menuItems.indexOf(document.activeElement);
      if (e.key === "ArrowDown") {
        e.preventDefault();
        menuItems[(idx + 1) % menuItems.length].focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        menuItems[(idx - 1 + menuItems.length) % menuItems.length].focus();
      }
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

  const estHeight = items.length * 36 + 16;
  const safeX = typeof window !== "undefined" ? Math.min(x, window.innerWidth - 216) : x;
  const safeY = typeof window !== "undefined" ? Math.min(y, window.innerHeight - estHeight) : y;

  const menuEl = (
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

  return typeof document !== "undefined" ? createPortal(menuEl, document.body) : menuEl;
};
