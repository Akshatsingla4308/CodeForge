import React, { useEffect, useId } from "react";
import { X } from "lucide-react";

export const Dialog = ({
  isOpen,
  onClose,
  title,
  description = "",
  maxWidth = "480px",
  disableBackdropClose = false,
  children
}) => {
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape" && !disableBackdropClose) {
        onClose?.();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, disableBackdropClose, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={() => !disableBackdropClose && onClose?.()}
    >
      <div
        className="modal-card"
        style={{ maxWidth }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2 id={titleId} className="modal-title">
              {title}
            </h2>
            {description && (
              <p className="cf-dialog-desc">{description}</p>
            )}
          </div>
          {onClose && (
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              disabled={disableBackdropClose}
              aria-label="Close dialog"
            >
              <X size={17} />
            </button>
          )}
        </div>
        {children}
      </div>
    </div>
  );
};
