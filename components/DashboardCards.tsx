"use client";

import { Task } from "@/types/task";
import { CheckCircle2, Clock, ListTodo, TrendingUp } from "lucide-react";

interface DashboardCardsProps {
  tasks: Task[];
}

export default function DashboardCards({ tasks }: DashboardCardsProps) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "completed").length;
  const pending = tasks.filter((t) => t.status === "pending").length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  const cards = [
    {
      id: "card-total-tasks",
      label: "Total Tasks",
      value: total,
      icon: ListTodo,
      iconColor: "#6366f1",
      iconBg: "rgba(99,102,241,0.12)",
      gradient: "linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(139,92,246,0.08) 100%)",
      border: "rgba(99,102,241,0.2)",
    },
    {
      id: "card-completed-tasks",
      label: "Completed",
      value: completed,
      icon: CheckCircle2,
      iconColor: "#10b981",
      iconBg: "rgba(16,185,129,0.12)",
      gradient: "linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(5,150,105,0.08) 100%)",
      border: "rgba(16,185,129,0.2)",
    },
    {
      id: "card-pending-tasks",
      label: "Pending",
      value: pending,
      icon: Clock,
      iconColor: "#f59e0b",
      iconBg: "rgba(245,158,11,0.12)",
      gradient: "linear-gradient(135deg, rgba(245,158,11,0.08) 0%, rgba(217,119,6,0.08) 100%)",
      border: "rgba(245,158,11,0.2)",
    },
    {
      id: "card-completion-rate",
      label: "Completion Rate",
      value: `${pct}%`,
      icon: TrendingUp,
      iconColor: "#8b5cf6",
      iconBg: "rgba(139,92,246,0.12)",
      gradient: "linear-gradient(135deg, rgba(139,92,246,0.08) 0%, rgba(99,102,241,0.08) 100%)",
      border: "rgba(139,92,246,0.2)",
    },
  ];

  return (
    <section aria-label="Task overview" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map(({ id, label, value, icon: Icon, iconColor, iconBg, gradient, border }) => (
        <article
          key={id}
          id={id}
          className="relative rounded-2xl p-5 overflow-hidden transition-all duration-200 hover:-translate-y-0.5"
          style={{
            background: `var(--bg-surface)`,
            boxShadow: "var(--shadow-card)",
            border: `1px solid ${border}`,
          }}
        >
          {/* Gradient overlay */}
          <div
            className="absolute inset-0 pointer-events-none rounded-2xl"
            style={{ background: gradient }}
          />

          <div className="relative flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-2">
                {label}
              </p>
              <p className="text-3xl font-bold text-[var(--text-primary)] tabular-nums">
                {value}
              </p>
            </div>
            <div
              className="flex items-center justify-center w-10 h-10 rounded-xl shrink-0"
              style={{ background: iconBg }}
            >
              <Icon size={20} color={iconColor} strokeWidth={2} />
            </div>
          </div>

          {/* Progress bar for completion rate card */}
          {id === "card-completion-rate" && (
            <div className="relative mt-4">
              <div className="h-1.5 rounded-full bg-[var(--bg-elevated)] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${pct}%`,
                    background: "var(--brand-gradient)",
                  }}
                />
              </div>
            </div>
          )}

          {id !== "card-completion-rate" && (
            <p className="relative mt-3 text-xs text-[var(--text-muted)]">
              {id === "card-total-tasks" && "All tasks in your workspace"}
              {id === "card-completed-tasks" && `${pct}% of total completed`}
              {id === "card-pending-tasks" && `${total > 0 ? 100 - pct : 0}% still in progress`}
            </p>
          )}
        </article>
      ))}
    </section>
  );
}
