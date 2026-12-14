import React from "react";
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from "lucide-react";
import { useAppStore } from "../../store/useAppStore";

const ICON_MAP = {
  success: { icon: CheckCircle2, color: "#22c55e" },
  error: { icon: AlertCircle, color: "#ef4444" },
  warning: { icon: AlertTriangle, color: "#eab308" },
  info: { icon: Info, color: "#3b82f6" }
};

export const ToastContainer = () => {
  const toasts = useAppStore((s) => s.toasts);
  const removeToast = useAppStore((s) => s.removeToast);

  if (!toasts.length) return null;

  return (
    <div className="toast-stack" role="region" aria-label="Notifications" aria-live="polite">
      {toasts.map((toast) => {
        const cfg = ICON_MAP[toast.type] || ICON_MAP.info;
        const Icon = cfg.icon;
        return (
          <div key={toast.id} className={`toast-item toast-${toast.type || "info"}`}>
            <Icon size={17} color={cfg.color} style={{ flexShrink: 0 }} />
            <span className="toast-message">{toast.message}</span>
            <button
              type="button"
              className="toast-close"
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss notification"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
};
