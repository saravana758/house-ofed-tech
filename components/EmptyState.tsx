"use client";

import { ClipboardList } from "lucide-react";

interface EmptyStateProps {
  hasSearch: boolean;
  onClear: () => void;
  onAddTask: () => void;
}

export default function EmptyState({ hasSearch, onClear, onAddTask }: EmptyStateProps) {
  return (
    <div
      className="col-span-full flex flex-col items-center justify-center py-20 px-4 text-center rounded-2xl"
      style={{
        background: "var(--bg-surface)",
        border: "1px dashed var(--border-default)",
      }}
    >
      {/* Illustration */}
      <div
        className="flex items-center justify-center w-16 h-16 rounded-2xl mb-5"
        style={{ background: "rgba(99,102,241,0.1)" }}
      >
        <ClipboardList size={32} color="var(--brand-primary)" strokeWidth={1.5} />
      </div>

      <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
        {hasSearch ? "No tasks found" : "No tasks yet"}
      </h3>
      <p className="text-sm text-[var(--text-muted)] max-w-xs mb-6 leading-relaxed">
        {hasSearch
          ? "No tasks match your current search or filter. Try adjusting your query."
          : "You haven't created any tasks yet. Get started by adding your first task."}
      </p>

      <div className="flex items-center gap-3">
        {hasSearch && (
          <button
            onClick={onClear}
            id="clear-search-btn"
            className={[
              "px-4 py-2 text-sm font-medium rounded-xl",
              "border border-[var(--border-default)]",
              "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
              "hover:bg-[var(--bg-elevated)] transition-colors",
            ].join(" ")}
          >
            Clear filters
          </button>
        )}
        <button
          onClick={onAddTask}
          id="empty-add-task-btn"
          className="px-4 py-2 text-sm font-semibold text-white rounded-xl hover:opacity-90 active:scale-95 transition-all"
          style={{ background: "var(--brand-gradient)" }}
        >
          + Add Task
        </button>
      </div>
    </div>
  );
}
