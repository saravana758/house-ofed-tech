"use client";

import PageShell from "@/components/PageShell";
import { useProjects } from "@/hooks/useProjects";
import TaskSkeleton from "@/components/TaskSkeleton";
import Toast from "@/components/Toast";
import {
  FolderKanban,
  Plus,
  Calendar,
  Users,
  MoreHorizontal,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  AlertCircle,
} from "lucide-react";

type ProjectStatus = "active" | "completed" | "paused";

const AVATAR_GRADIENTS: Record<string, string> = {
  JD: "linear-gradient(135deg, #6366f1, #8b5cf6)",
  SK: "linear-gradient(135deg, #ec4899, #f43f5e)",
  AT: "linear-gradient(135deg, #10b981, #059669)",
  PS: "linear-gradient(135deg, #f59e0b, #d97706)",
};

const STATUS_CONFIG: Record<
  ProjectStatus,
  { label: string; icon: React.ElementType; color: string; bg: string }
> = {
  active: {
    label: "Active",
    icon: Clock,
    color: "#6366f1",
    bg: "rgba(99,102,241,0.12)",
  },
  completed: {
    label: "Completed",
    icon: CheckCircle2,
    color: "#10b981",
    bg: "rgba(16,185,129,0.12)",
  },
  paused: {
    label: "Paused",
    icon: AlertCircle,
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.12)",
  },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function ProjectsPage() {
  const { projects, loading, toasts, dismissToast } = useProjects();

  const activeCount = projects.filter((p) => p.status === "active").length;
  const completedCount = projects.filter((p) => p.status === "completed").length;
  const pausedCount = projects.filter((p) => p.status === "paused").length;

  return (
    <PageShell>
      {/* ── Header ─────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div
              className="flex items-center justify-center w-9 h-9 rounded-xl"
              style={{ background: "rgba(99,102,241,0.12)" }}
            >
              <FolderKanban size={18} color="#6366f1" />
            </div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)] tracking-tight">
              Projects
            </h1>
          </div>
          <p className="text-sm text-[var(--text-muted)] ml-11">
            {projects.length} total · {activeCount} active · {completedCount} completed
          </p>
        </div>
        <button
          id="new-project-btn"
          className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white rounded-xl hover:opacity-90 active:scale-95 transition-all shadow-lg self-start sm:self-auto"
          style={{ background: "var(--brand-gradient)" }}
        >
          <Plus size={16} />
          New Project
        </button>
      </div>

      {/* ── Summary Stats ──────────────────────────── */}
      <div className="grid grid-cols-3 gap-3 mb-7">
        {[
          {
            label: "Active",
            count: activeCount,
            color: "#6366f1",
            bg: "rgba(99,102,241,0.1)",
          },
          {
            label: "Completed",
            count: completedCount,
            color: "#10b981",
            bg: "rgba(16,185,129,0.1)",
          },
          {
            label: "Paused",
            count: pausedCount,
            color: "#f59e0b",
            bg: "rgba(245,158,11,0.1)",
          },
        ].map((s) => (
          <div
            key={s.label}
            className="p-4 rounded-xl border"
            style={{
              background: "var(--bg-surface)",
              borderColor: "var(--border-default)",
            }}
          >
            <p className="text-[10px] font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-1">
              {s.label}
            </p>
            <p
              className="text-2xl font-bold tabular-nums"
              style={{ color: s.color }}
            >
              {s.count}
            </p>
          </div>
        ))}
      </div>

      {/* ── Project Cards ──────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => <TaskSkeleton key={i} />)
        ) : (
          projects.map((project) => {
            const StatusConf = STATUS_CONFIG[project.status];
            const StatusIcon = StatusConf.icon;
            return (
              <article
                key={project.id}
                id={`project-card-${project.id}`}
                className="relative flex flex-col rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-1"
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
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "var(--shadow-card)";
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--border-default)";
                }}
              >
                {/* Gradient top bar */}
                <div className="h-1" style={{ background: project.gradient }} />

                <div className="p-5 flex flex-col gap-4 flex-1">
                  {/* Top row */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span
                          className="px-2 py-0.5 text-[10px] font-bold rounded-full"
                          style={{
                            background: project.tagColor + "18",
                            color: project.tagColor,
                          }}
                        >
                          {project.tag}
                        </span>
                        <span
                          className="flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold rounded-full"
                          style={{
                            background: StatusConf.bg,
                            color: StatusConf.color,
                          }}
                        >
                          <StatusIcon size={9} strokeWidth={2.5} />
                          {StatusConf.label}
                        </span>
                      </div>
                      <h2 className="text-sm font-bold text-[var(--text-primary)] leading-snug truncate">
                        {project.name}
                      </h2>
                    </div>
                    <button
                      className="p-1.5 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] transition-colors shrink-0"
                      aria-label="Project options"
                    >
                      <MoreHorizontal size={15} />
                    </button>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed line-clamp-2 flex-1">
                    {project.description}
                  </p>

                  {/* Progress */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-[var(--text-muted)] font-medium">
                        Progress
                      </span>
                      <span className="text-xs font-bold text-[var(--text-primary)]">
                        {project.progress}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[var(--bg-elevated)] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${project.progress}%`,
                          background: project.gradient,
                        }}
                      />
                    </div>
                    <p className="text-[10px] text-[var(--text-muted)] mt-1.5">
                      {project.tasksDone} of {project.tasksTotal} tasks done
                    </p>
                  </div>

                  {/* Footer */}
                  <div
                    className="flex items-center justify-between pt-3 border-t"
                    style={{ borderColor: "var(--border-default)" }}
                  >
                    {/* Team avatars */}
                    <div className="flex items-center">
                      {project.team.slice(0, 3).map((initials, idx) => (
                        <div
                          key={initials + idx}
                          className="w-6 h-6 rounded-full border-2 border-[var(--bg-surface)] flex items-center justify-center text-[9px] font-bold text-white"
                          style={{
                            background:
                              AVATAR_GRADIENTS[initials] ||
                              "var(--brand-gradient)",
                            marginLeft: idx > 0 ? "-6px" : "0",
                          }}
                          title={initials}
                        >
                          {initials}
                        </div>
                      ))}
                      {project.team.length > 3 && (
                        <div
                          className="w-6 h-6 rounded-full border-2 border-[var(--bg-surface)] flex items-center justify-center text-[9px] font-semibold -ml-1.5"
                          style={{
                            background: "var(--bg-elevated)",
                            color: "var(--text-muted)",
                          }}
                        >
                          +{project.team.length - 3}
                        </div>
                      )}
                      <div className="flex items-center gap-1 ml-2 text-[var(--text-muted)]">
                        <Users size={10} />
                        <span className="text-[10px]">{project.team.length}</span>
                      </div>
                    </div>

                    {/* Due date */}
                    <div className="flex items-center gap-1 text-[var(--text-muted)]">
                      <Calendar size={10} />
                      <span className="text-[10px] font-medium">
                        {formatDate(project.dueDate)}
                      </span>
                    </div>

                    {/* Open link */}
                    <button
                      className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--brand-primary)] hover:bg-[rgba(99,102,241,0.08)] transition-colors"
                      aria-label="Open project"
                    >
                      <ArrowUpRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
      <Toast toasts={toasts} onDismiss={dismissToast} />
    </PageShell>
  );
}
