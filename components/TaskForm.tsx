"use client";

import { useEffect, useRef, useState } from "react";
import { X, Loader2 } from "lucide-react";
import { Task, TaskFormData, TaskStatus } from "@/types/task";

interface TaskFormProps {
  open: boolean;
  editingTask: Task | null;
  loading: boolean;
  onClose: () => void;
  onSave: (data: TaskFormData) => void;
}

const EMPTY_FORM: TaskFormData = { title: "", description: "", status: "pending" };

export default function TaskForm({
  open,
  editingTask,
  loading,
  onClose,
  onSave,
}: TaskFormProps) {
  const [form, setForm] = useState<TaskFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof TaskFormData, string>>>({});
  const firstInputRef = useRef<HTMLInputElement>(null);

  // Populate form when editing
  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title,
        description: editingTask.description,
        status: editingTask.status,
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [editingTask, open]);

  // Focus first input when modal opens
  useEffect(() => {
    if (open) {
      setTimeout(() => firstInputRef.current?.focus(), 60);
    }
  }, [open]);

  // Trap ESC key
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  function validate(): boolean {
    const errs: typeof errors = {};
    if (!form.title.trim()) errs.title = "Title is required";
    if (!form.description.trim()) errs.description = "Description is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    onSave({ ...form, title: form.title.trim(), description: form.description.trim() });
    onClose();
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-form-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Modal panel */}
      <div
        className="relative w-full max-w-md rounded-2xl overflow-hidden animate-slide-up"
        style={{
          background: "var(--bg-surface)",
          boxShadow: "var(--shadow-modal)",
          border: "1px solid var(--border-default)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4 border-b"
          style={{ borderColor: "var(--border-default)" }}
        >
          <div>
            <h2
              id="task-form-title"
              className="text-base font-semibold text-[var(--text-primary)]"
            >
              {editingTask ? "Edit Task" : "New Task"}
            </h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              {editingTask
                ? "Update the details below and save."
                : "Fill in the details to create a new task."}
            </p>
          </div>
          <button
            onClick={onClose}
            id="close-task-form"
            className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors"
            aria-label="Close dialog"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form body */}
        <form onSubmit={handleSubmit} noValidate className="px-6 py-5 space-y-4">
          {/* Title */}
          <div>
            <label
              htmlFor="task-title"
              className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5 uppercase tracking-wide"
            >
              Title <span className="text-red-500">*</span>
            </label>
            <input
              ref={firstInputRef}
              id="task-title"
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Design the onboarding flow"
              className={[
                "w-full px-3.5 py-2.5 text-sm rounded-xl",
                "bg-[var(--bg-elevated)] text-[var(--text-primary)]",
                "border placeholder:text-[var(--text-muted)]",
                "focus:ring-2 focus:ring-indigo-500/20 focus:border-[var(--border-focus)]",
                errors.title ? "border-red-400" : "border-[var(--border-default)]",
              ].join(" ")}
              aria-describedby={errors.title ? "title-error" : undefined}
              aria-invalid={!!errors.title}
            />
            {errors.title && (
              <p id="title-error" className="mt-1 text-xs text-red-500">
                {errors.title}
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="task-description"
              className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5 uppercase tracking-wide"
            >
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              id="task-description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe what needs to be done…"
              rows={4}
              className={[
                "w-full px-3.5 py-2.5 text-sm rounded-xl resize-none",
                "bg-[var(--bg-elevated)] text-[var(--text-primary)]",
                "border placeholder:text-[var(--text-muted)]",
                "focus:ring-2 focus:ring-indigo-500/20 focus:border-[var(--border-focus)]",
                errors.description ? "border-red-400" : "border-[var(--border-default)]",
              ].join(" ")}
              aria-describedby={errors.description ? "desc-error" : undefined}
              aria-invalid={!!errors.description}
            />
            {errors.description && (
              <p id="desc-error" className="mt-1 text-xs text-red-500">
                {errors.description}
              </p>
            )}
          </div>

          {/* Status */}
          <div>
            <label
              htmlFor="task-status"
              className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5 uppercase tracking-wide"
            >
              Status
            </label>
            <select
              id="task-status"
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value as TaskStatus })
              }
              className={[
                "w-full px-3.5 py-2.5 text-sm rounded-xl cursor-pointer",
                "bg-[var(--bg-elevated)] text-[var(--text-primary)]",
                "border border-[var(--border-default)]",
                "focus:ring-2 focus:ring-indigo-500/20 focus:border-[var(--border-focus)]",
              ].join(" ")}
            >
              <option value="pending">⏳ Pending</option>
              <option value="completed">✅ Completed</option>
            </select>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              id="cancel-task-form"
              className={[
                "flex-1 px-4 py-2.5 text-sm font-medium rounded-xl",
                "border border-[var(--border-default)]",
                "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                "hover:bg-[var(--bg-elevated)] transition-colors",
              ].join(" ")}
            >
              Cancel
            </button>
            <button
              type="submit"
              id="save-task-form"
              disabled={loading}
              className={[
                "flex-1 flex items-center justify-center gap-2 px-4 py-2.5",
                "text-sm font-semibold text-white rounded-xl",
                "transition-all duration-150",
                "disabled:opacity-60 disabled:cursor-not-allowed",
                "hover:opacity-90 active:scale-95",
              ].join(" ")}
              style={{ background: "var(--brand-gradient)" }}
            >
              {loading ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  Saving…
                </>
              ) : editingTask ? (
                "Update Task"
              ) : (
                "Create Task"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
