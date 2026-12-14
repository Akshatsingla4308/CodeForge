import React, { useId } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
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
  const descId = useId();

  return (
    <DialogPrimitive.Root
      open={Boolean(isOpen)}
      onOpenChange={(nextOpen) => {
        if (!nextOpen && !disableBackdropClose) {
          onClose?.();
        }
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="modal-backdrop" />
        <DialogPrimitive.Content
          className="modal-card cf-radix-dialog-content"
          style={{ maxWidth }}
          aria-describedby={description ? descId : undefined}
          onEscapeKeyDown={(e) => {
            if (disableBackdropClose) e.preventDefault();
          }}
          onInteractOutside={(e) => {
            if (disableBackdropClose) e.preventDefault();
          }}
        >
          <div className="modal-header">
            <div>
              <DialogPrimitive.Title className="modal-title">
                {title}
              </DialogPrimitive.Title>
              {description && (
                <DialogPrimitive.Description id={descId} className="cf-dialog-desc">
                  {description}
                </DialogPrimitive.Description>
              )}
            </div>

            {onClose && (
              <DialogPrimitive.Close asChild>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={onClose}
                  disabled={disableBackdropClose}
                  aria-label="Close dialog"
                >
                  <X size={17} aria-hidden="true" />
                </button>
              </DialogPrimitive.Close>
            )}
          </div>
          {children}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};
