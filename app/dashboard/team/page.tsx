"use client";

import PageShell from "@/components/PageShell";
import {
  Users,
  Mail,
  MoreHorizontal,
  CheckCircle2,
  Clock,
  Crown,
  Shield,
  User,
  UserPlus,
  Star,
} from "lucide-react";

const TEAM_MEMBERS = [
  {
    id: "u1",
    name: "John Doe",
    role: "Admin",
    email: "john@example.com",
    avatar: "JD",
    gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    status: "online",
    tasksCompleted: 34,
    tasksPending: 5,
    department: "Engineering",
    roleIcon: Crown,
    roleColor: "#f59e0b",
  },
  {
    id: "u2",
    name: "Sarah Kim",
    role: "Designer",
    email: "sarah@example.com",
    avatar: "SK",
    gradient: "linear-gradient(135deg, #ec4899, #f43f5e)",
    status: "online",
    tasksCompleted: 28,
    tasksPending: 3,
    department: "Design",
    roleIcon: Star,
    roleColor: "#ec4899",
  },
  {
    id: "u3",
    name: "Alex Turner",
    role: "Developer",
    email: "alex@example.com",
    avatar: "AT",
    gradient: "linear-gradient(135deg, #10b981, #059669)",
    status: "away",
    tasksCompleted: 41,
    tasksPending: 8,
    department: "Engineering",
    roleIcon: Shield,
    roleColor: "#10b981",
  },
  {
    id: "u4",
    name: "Priya Sharma",
    role: "Product Manager",
    email: "priya@example.com",
    avatar: "PS",
    gradient: "linear-gradient(135deg, #f59e0b, #d97706)",
    status: "offline",
    tasksCompleted: 19,
    tasksPending: 12,
    department: "Product",
    roleIcon: User,
    roleColor: "#f59e0b",
  },
];

const STATUS_COLORS: Record<string, string> = {
  online: "#10b981",
  away: "#f59e0b",
  offline: "#94a3b8",
};

export default function TeamPage() {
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
              <Users size={18} color="#6366f1" />
            </div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)] tracking-tight">
              Team
            </h1>
          </div>
          <p className="text-sm text-[var(--text-muted)] ml-11">
            {TEAM_MEMBERS.length} members · {TEAM_MEMBERS.filter((m) => m.status === "online").length} online
          </p>
        </div>
        <button
          id="invite-member-btn"
          className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white rounded-xl hover:opacity-90 active:scale-95 transition-all shadow-lg self-start sm:self-auto"
          style={{ background: "var(--brand-gradient)" }}
        >
          <UserPlus size={16} />
          Invite Member
        </button>
      </div>

      {/* ── Department legend ──────────────────────── */}
      <div className="flex flex-wrap gap-2 mb-6">
        {["Engineering", "Design", "Product"].map((dept) => (
          <span
            key={dept}
            className="px-3 py-1 text-xs font-semibold rounded-full border"
            style={{
              background: "var(--bg-surface)",
              borderColor: "var(--border-default)",
              color: "var(--text-secondary)",
            }}
          >
            {dept} · {TEAM_MEMBERS.filter((m) => m.department === dept).length}
          </span>
        ))}
      </div>

      {/* ── Member Cards ───────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {TEAM_MEMBERS.map((member) => {
          const RoleIcon = member.roleIcon;
          const totalTasks = member.tasksCompleted + member.tasksPending;
          const pct = totalTasks > 0 ? Math.round((member.tasksCompleted / totalTasks) * 100) : 0;
          return (
            <article
              key={member.id}
              id={`member-card-${member.id}`}
              className="relative flex flex-col rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-1"
              style={{
                background: "var(--bg-surface)",
                boxShadow: "var(--shadow-card)",
                border: "1px solid var(--border-default)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-card-hover)";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(99,102,241,0.25)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-card)";
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border-default)";
              }}
            >
              {/* Card top accent */}
              <div className="h-1.5 w-full" style={{ background: member.gradient }} />

              <div className="p-5 flex flex-col gap-4">
                {/* Avatar + menu */}
                <div className="flex items-start justify-between">
                  <div className="relative">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center text-base font-bold text-white shadow-lg"
                      style={{ background: member.gradient }}
                    >
                      {member.avatar}
                    </div>
                    {/* Status dot */}
                    <span
                      className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-[var(--bg-surface)]"
                      style={{ background: STATUS_COLORS[member.status] }}
                      title={member.status}
                    />
                  </div>
                  <button
                    className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors"
                    aria-label="Member options"
                  >
                    <MoreHorizontal size={16} />
                  </button>
                </div>

                {/* Info */}
                <div>
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <p className="text-sm font-semibold text-[var(--text-primary)]">{member.name}</p>
                    <RoleIcon size={12} color={member.roleColor} />
                  </div>
                  <span
                    className="inline-block px-2 py-0.5 text-[10px] font-semibold rounded-full mb-2"
                    style={{
                      background: member.roleColor + "18",
                      color: member.roleColor,
                    }}
                  >
                    {member.role}
                  </span>
                  <div className="flex items-center gap-1.5 text-[var(--text-muted)]">
                    <Mail size={11} />
                    <span className="text-xs truncate">{member.email}</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl text-center" style={{ background: "var(--bg-elevated)" }}>
                    <div className="flex items-center justify-center gap-1 mb-0.5">
                      <CheckCircle2 size={11} color="#10b981" />
                      <span className="text-base font-bold text-[var(--text-primary)] tabular-nums">
                        {member.tasksCompleted}
                      </span>
                    </div>
                    <p className="text-[10px] text-[var(--text-muted)] font-medium">Completed</p>
                  </div>
                  <div className="p-2.5 rounded-xl text-center" style={{ background: "var(--bg-elevated)" }}>
                    <div className="flex items-center justify-center gap-1 mb-0.5">
                      <Clock size={11} color="#f59e0b" />
                      <span className="text-base font-bold text-[var(--text-primary)] tabular-nums">
                        {member.tasksPending}
                      </span>
                    </div>
                    <p className="text-[10px] text-[var(--text-muted)] font-medium">Pending</p>
                  </div>
                </div>

                {/* Progress */}
                <div>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-[10px] text-[var(--text-muted)] font-medium">Progress</span>
                    <span className="text-[10px] font-bold text-[var(--text-primary)]">{pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[var(--bg-elevated)] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${pct}%`, background: member.gradient }}
                    />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </PageShell>
  );
}
