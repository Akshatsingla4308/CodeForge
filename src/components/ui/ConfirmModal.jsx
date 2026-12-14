import React from "react";
import { AlertTriangle } from "lucide-react";
import { Dialog } from "./Dialog";
import { Button } from "./Button";

export const ConfirmModal = ({
  isOpen,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "primary",
  isBusy = false,
  onConfirm,
  onCancel
}) => {
  return (
    <Dialog
      isOpen={isOpen}
      onClose={isBusy ? undefined : onCancel}
      disableBackdropClose={isBusy}
      maxWidth="440px"
      title={
        <span style={{ display: "inline-flex", alignItems: "center", gap: "0.65rem" }}>
          <span className={`cf-dialog-icon ${variant === "danger" ? "is-danger" : ""}`}>
            <AlertTriangle size={16} aria-hidden="true" />
          </span>
          <span>{title}</span>
        </span>
      }
    >
      <p className="cf-dialog-message">{message}</p>

      <div className="cf-dialog-actions">
        <Button
          variant="secondary"
          onClick={onCancel}
          disabled={isBusy}
        >
          {cancelLabel}
        </Button>
        <Button
          variant={variant === "danger" ? "danger" : "primary"}
          onClick={onConfirm}
          loading={isBusy}
        >
          {isBusy ? "Processing..." : confirmLabel}
        </Button>
      </div>
    </Dialog>
  );
};
