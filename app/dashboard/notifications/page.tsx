"use client";

import { useState } from "react";
import PageShell from "@/components/PageShell";
import {
  Bell,
  CheckCircle2,
  AlertCircle,
  Info,
  Zap,
  Trash2,
  CheckCheck,
  Clock,
  Star,
  MessageSquare,
} from "lucide-react";

type NotifType = "success" | "warning" | "info" | "mention" | "system";

interface Notification {
  id: string;
  type: NotifType;
  title: string;
  message: string;
  time: string;
  read: boolean;
  avatar?: string;
  avatarGradient?: string;
}

const INITIAL_NOTIFS: Notification[] = [
  {
    id: "n1",
    type: "mention",
    title: "Sarah mentioned you",
    message: "Hey @John, can you review the brand redesign mockups before the standup?",
    time: "2m ago",
    read: false,
    avatar: "SK",
    avatarGradient: "linear-gradient(135deg, #ec4899, #f43f5e)",
  },
  {
    id: "n2",
    type: "success",
    title: "Task completed",
    message: "\"Set up MongoDB schema\" was marked as completed by Alex Turner.",
    time: "18m ago",
    read: false,
  },
  {
    id: "n3",
    type: "warning",
    title: "Task overdue",
    message: "\"Cross-device responsive QA\" is 2 days past its due date.",
    time: "1h ago",
    read: false,
  },
  {
    id: "n4",
    type: "info",
    title: "New project created",
    message: "Priya Sharma created the \"Analytics Dashboard\" project and assigned you.",
    time: "3h ago",
    read: true,
    avatar: "PS",
    avatarGradient: "linear-gradient(135deg, #f59e0b, #d97706)",
  },
  {
    id: "n5",
    type: "system",
    title: "System update",
    message: "TaskFlow v1.1.0 is now available. New features: bulk actions, CSV export, and dark mode improvements.",
    time: "1d ago",
    read: true,
  },
  {
    id: "n6",
    type: "mention",
    title: "Alex mentioned you",
    message: "@John the API endpoints are ready for testing. Check the updated docs.",
    time: "2d ago",
    read: true,
    avatar: "AT",
    avatarGradient: "linear-gradient(135deg, #10b981, #059669)",
  },
  {
    id: "n7",
    type: "success",
    title: "Sprint completed",
    message: "Sprint 4 has been successfully closed with 92% completion rate.",
    time: "3d ago",
    read: true,
  },
];

const TYPE_CONFIG: Record<NotifType, { icon: React.ElementType; color: string; bg: string }> = {
  success: { icon: CheckCircle2, color: "#10b981", bg: "rgba(16,185,129,0.12)" },
  warning: { icon: AlertCircle, color: "#f59e0b", bg: "rgba(245,158,11,0.12)" },
  info: { icon: Info, color: "#6366f1", bg: "rgba(99,102,241,0.12)" },
  mention: { icon: MessageSquare, color: "#8b5cf6", bg: "rgba(139,92,246,0.12)" },
  system: { icon: Zap, color: "#3b82f6", bg: "rgba(59,130,246,0.12)" },
};

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState<Notification[]>(INITIAL_NOTIFS);
  const [activeFilter, setActiveFilter] = useState<"all" | "unread">("all");

  const unreadCount = notifs.filter((n) => !n.read).length;
  const displayed = activeFilter === "unread" ? notifs.filter((n) => !n.read) : notifs;

  function markAllRead() {
    setNotifs((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  function markRead(id: string) {
    setNotifs((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }

  function deleteNotif(id: string) {
    setNotifs((prev) => prev.filter((n) => n.id !== id));
  }

  return (
    <PageShell>
      {/* ── Header ─────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div
              className="relative flex items-center justify-center w-9 h-9 rounded-xl"
              style={{ background: "rgba(99,102,241,0.12)" }}
            >
              <Bell size={18} color="#6366f1" />
              {unreadCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[9px] font-bold text-white flex items-center justify-center"
                  style={{ background: "#6366f1" }}
                >
                  {unreadCount}
                </span>
              )}
            </div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)] tracking-tight">
              Notifications
            </h1>
          </div>
          <p className="text-sm text-[var(--text-muted)] ml-11">
            {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? "s" : ""}` : "All caught up!"}
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            id="mark-all-read-btn"
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl border transition-all hover:bg-[var(--bg-elevated)] self-start sm:self-auto"
            style={{
              color: "var(--text-secondary)",
              borderColor: "var(--border-default)",
            }}
          >
            <CheckCheck size={15} />
            Mark all as read
          </button>
        )}
      </div>

      {/* ── Filter tabs ────────────────────────────── */}
      <div
        className="flex items-center gap-1 p-1 rounded-xl mb-6 self-start"
        style={{ background: "var(--bg-elevated)" }}
      >
        {(["all", "unread"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveFilter(tab)}
            className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-lg transition-all capitalize"
            style={
              activeFilter === tab
                ? { background: "var(--bg-surface)", color: "#6366f1", boxShadow: "var(--shadow-card)" }
                : { color: "var(--text-muted)" }
            }
          >
            {tab === "all" ? "All" : "Unread"}
            {tab === "unread" && unreadCount > 0 && (
              <span
                className="px-1.5 py-0.5 text-[9px] font-bold rounded-full"
                style={{ background: "#6366f1", color: "#fff" }}
              >
                {unreadCount}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── Notification List ──────────────────────── */}
      <div className="space-y-3 max-w-2xl">
        {displayed.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-16 rounded-2xl border border-dashed"
            style={{ background: "var(--bg-surface)", borderColor: "var(--border-default)" }}
          >
            <div className="w-12 h-12 flex items-center justify-center rounded-2xl mb-3" style={{ background: "rgba(99,102,241,0.1)" }}>
              <Bell size={24} color="#6366f1" strokeWidth={1.5} />
            </div>
            <p className="text-sm font-semibold text-[var(--text-primary)] mb-1">All caught up!</p>
            <p className="text-xs text-[var(--text-muted)]">No unread notifications.</p>
          </div>
        ) : (
          displayed.map((notif) => {
            const conf = TYPE_CONFIG[notif.type];
            const Icon = conf.icon;
            return (
              <div
                key={notif.id}
                id={`notif-${notif.id}`}
                className="group flex items-start gap-4 p-4 rounded-2xl border transition-all duration-150"
                style={{
                  background: notif.read ? "var(--bg-surface)" : "var(--bg-elevated)",
                  borderColor: notif.read ? "var(--border-default)" : "rgba(99,102,241,0.2)",
                  borderLeft: notif.read ? undefined : "3px solid #6366f1",
                }}
              >
                {/* Icon or avatar */}
                {notif.avatar ? (
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold text-white shrink-0"
                    style={{ background: notif.avatarGradient }}
                  >
                    {notif.avatar}
                  </div>
                ) : (
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: conf.bg }}
                  >
                    <Icon size={17} color={conf.color} />
                  </div>
                )}

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-0.5">
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {notif.title}
                      {!notif.read && (
                        <span
                          className="inline-block w-1.5 h-1.5 rounded-full ml-1.5 mb-0.5 align-middle"
                          style={{ background: "#6366f1" }}
                        />
                      )}
                    </p>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                      {!notif.read && (
                        <button
                          onClick={() => markRead(notif.id)}
                          className="p-1 rounded-md text-[var(--text-muted)] hover:text-[#6366f1] hover:bg-[rgba(99,102,241,0.08)] transition-colors"
                          title="Mark as read"
                        >
                          <Star size={13} />
                        </button>
                      )}
                      <button
                        onClick={() => deleteNotif(notif.id)}
                        className="p-1 rounded-md text-[var(--text-muted)] hover:text-red-500 hover:bg-[rgba(239,68,68,0.08)] transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed mb-1.5">
                    {notif.message}
                  </p>
                  <div className="flex items-center gap-1 text-[var(--text-muted)]">
                    <Clock size={10} />
                    <span className="text-[10px] font-medium">{notif.time}</span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </PageShell>
  );
}
