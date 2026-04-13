"use client";

import { Task } from "@/types/task";
import { Calendar, Pencil, Trash2, CheckCircle2, Clock } from "lucide-react";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function TaskCard({ task, onEdit, onDelete }: TaskCardProps) {
  const isCompleted = task.status === "completed";

  return (
    <article
      id={`task-card-${task.id}`}
      className="group flex flex-col gap-3 p-5 rounded-2xl transition-all duration-200 hover:-translate-y-1"
      style={{
        background: "var(--bg-surface)",
        boxShadow: "var(--shadow-card)",
        border: "1px solid var(--border-default)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow =
          "var(--shadow-card-hover)";
        (e.currentTarget as HTMLElement).style.borderColor =
          "rgba(99,102,241,0.25)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-card)";
        (e.currentTarget as HTMLElement).style.borderColor =
          "var(--border-default)";
      }}
    >
      {/* ── Header: badge + action buttons ──── */}
      <div className="flex items-center justify-between gap-2">
        {/* Status badge */}
        <span
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border shrink-0"
          style={
            isCompleted
              ? {
                  background: "var(--status-completed-bg)",
                  color: "var(--status-completed-text)",
                  borderColor: "var(--status-completed-border)",
                }
              : {
                  background: "var(--status-pending-bg)",
                  color: "var(--status-pending-text)",
                  borderColor: "var(--status-pending-border)",
                }
          }
        >
          {isCompleted ? (
            <CheckCircle2 size={11} strokeWidth={2.5} />
          ) : (
            <Clock size={11} strokeWidth={2.5} />
          )}
          {isCompleted ? "Completed" : "Pending"}
        </span>

        {/* Action buttons — always mounted, fade in on hover */}
        <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
          <button
            id={`edit-task-${task.id}`}
            onClick={() => onEdit(task)}
            className="p-1.5 rounded-lg transition-colors"
            style={{ color: "var(--text-muted)" }}
            aria-label={`Edit task: ${task.title}`}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = "#6366f1";
              (e.currentTarget as HTMLElement).style.background =
                "rgba(99,102,241,0.08)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color =
                "var(--text-muted)";
              (e.currentTarget as HTMLElement).style.background = "transparent";
            }}
          >
            <Pencil size={14} />
          </button>
          <button
            id={`delete-task-${task.id}`}
            onClick={() => onDelete(task.id)}
            className="p-1.5 rounded-lg transition-colors"
            style={{ color: "var(--text-muted)" }}
            aria-label={`Delete task: ${task.title}`}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = "#ef4444";
              (e.currentTarget as HTMLElement).style.background =
                "rgba(239,68,68,0.08)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color =
                "var(--text-muted)";
              (e.currentTarget as HTMLElement).style.background = "transparent";
            }}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* ── Body ─────────────────────────────── */}
      <div className="flex-1 min-w-0">
        <h3
          className="text-sm font-semibold mb-1.5 line-clamp-2 leading-snug"
          style={{
            color: "var(--text-primary)",
            textDecoration: isCompleted ? "line-through" : "none",
            opacity: isCompleted ? 0.55 : 1,
          }}
        >
          {task.title}
        </h3>
        <p
          className="text-xs leading-relaxed line-clamp-3"
          style={{ color: "var(--text-secondary)" }}
        >
          {task.description}
        </p>
      </div>

      {/* ── Footer: date ─────────────────────── */}
      <div
        className="flex items-center gap-1.5 pt-3 border-t"
        style={{ borderColor: "var(--border-default)" }}
      >
        <Calendar
          size={12}
          className="shrink-0"
          style={{ color: "var(--text-muted)" }}
        />
        <time
          dateTime={task.createdAt}
          className="text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          Created {formatDate(task.createdAt)}
        </time>
      </div>
    </article>
  );
}
