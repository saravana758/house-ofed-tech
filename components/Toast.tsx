"use client";

import { CheckCircle2, XCircle, X } from "lucide-react";
import { ToastMessage } from "@/hooks/useTasks";

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export default function Toast({ toasts, onDismiss }: ToastProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-6 right-6 z-[60] flex flex-col gap-2"
      aria-live="polite"
      aria-label="Notifications"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          id={`toast-${toast.id}`}
          className="animate-toast-in flex items-start gap-3 px-4 py-3 rounded-xl min-w-64 max-w-xs shadow-xl"
          style={{
            background: "var(--bg-surface)",
            border: `1px solid ${toast.type === "success" ? "var(--status-completed-border)" : "#fca5a5"}`,
            boxShadow: "var(--shadow-modal)",
          }}
          role="alert"
        >
          {/* Icon */}
          {toast.type === "success" ? (
            <CheckCircle2 size={18} className="shrink-0 mt-0.5" color="var(--status-completed-text)" />
          ) : (
            <XCircle size={18} className="shrink-0 mt-0.5" color="#ef4444" />
          )}

          {/* Message */}
          <p className="flex-1 text-sm font-medium text-[var(--text-primary)]">
            {toast.message}
          </p>

          {/* Dismiss */}
          <button
            onClick={() => onDismiss(toast.id)}
            className="shrink-0 p-0.5 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
            aria-label="Dismiss notification"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
