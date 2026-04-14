"use client";

import { useState, useMemo, useEffect } from "react";
import { Task, TaskFormData } from "@/types/task";
import { useTasks } from "@/hooks/useTasks";

import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import DashboardCards from "@/components/DashboardCards";
import TaskCard from "@/components/TaskCard";
import TaskForm from "@/components/TaskForm";
import TaskSkeleton from "@/components/TaskSkeleton";
import EmptyState from "@/components/EmptyState";
import Toast from "@/components/Toast";
import Footer from "@/components/Footer";
import AIAssistant from "@/components/AIAssistant";

import {
  Plus,
  ChevronDown,
  Sparkles,
  ArrowRight,
  Clock,
  CheckCircle2,
} from "lucide-react";

type FilterValue = "all" | "pending" | "completed";

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All Tasks" },
  { value: "pending", label: "⏳ Pending" },
  { value: "completed", label: "✅ Completed" },
];

/** Returns a greeting based on the current hour */
function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

/** Format today's date nicely */
function getTodayLabel() {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export default function DashboardPage() {
  const { tasks, loading, toasts, addTask, updateTask, deleteTask, dismissToast } =
    useTasks();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<FilterValue>("all");
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Simulate initial skeleton load (900 ms)
  const [initialLoad, setInitialLoad] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setInitialLoad(false), 900);
    return () => clearTimeout(t);
  }, []);

  // Derived: filtered + searched tasks
  const filteredTasks = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return tasks.filter((t) => {
      const matchesFilter = filter === "all" || t.status === filter;
      const matchesSearch =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });
  }, [tasks, searchQuery, filter]);

  // Stats for banner
  const completedCount = tasks.filter((t) => t.status === "completed").length;
  const pendingCount = tasks.filter((t) => t.status === "pending").length;
  const pct = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  // Most recent pending task
  const nextUp = tasks
    .filter((t) => t.status === "pending")
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0];

  function openAddForm() {
    setEditingTask(null);
    setFormOpen(true);
  }

  function openEditForm(task: Task) {
    setEditingTask(task);
    setFormOpen(true);
  }

  function handleSave(data: TaskFormData) {
    if (editingTask) {
      updateTask(editingTask.id, data);
    } else {
      addTask(data);
    }
  }

  function clearFilters() {
    setSearchQuery("");
    setFilter("all");
  }

  const hasActiveFilters = searchQuery.trim() !== "" || filter !== "all";

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--bg-base)" }}>
      {/* Sidebar */}
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Navbar */}
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onMenuClick={() => setSidebarOpen(true)}
      />

      {/* Main */}
      <main
        className="flex-1 flex flex-col"
        style={{ paddingTop: "var(--navbar-height)" }}
      >
        <div className="lg:pl-64 flex flex-col flex-1">
          <div className="flex-1 flex flex-col px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-7xl w-full mx-auto">

            {/* ── Hero / Greeting Banner ─────────────────────────────────── */}
            <div
              className="relative rounded-2xl p-6 sm:p-8 mb-8 overflow-hidden"
              style={{
                background: "var(--brand-gradient)",
              }}
            >
              {/* Background decoration circles */}
              <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full opacity-10 bg-white" />
              <div className="absolute -bottom-8 right-24 w-28 h-28 rounded-full opacity-10 bg-white" />
              <div className="absolute top-4 right-40 w-12 h-12 rounded-full opacity-10 bg-white" />

              <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Sparkles size={14} className="text-indigo-200" />
                    <span className="text-xs font-medium text-indigo-200 uppercase tracking-widest">
                      {getTodayLabel()}
                    </span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-1">
                    {getGreeting()} 👋
                  </h1>
                  <p className="text-indigo-200 text-sm leading-relaxed max-w-sm">
                    You have{" "}
                    <span className="font-semibold text-white">{pendingCount} pending tasks</span>{" "}
                    and completed{" "}
                    <span className="font-semibold text-white">{pct}%</span> of your
                    work. Keep it up!
                  </p>

                  {/* Progress bar */}
                  <div className="mt-4 max-w-xs">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-indigo-200">Overall progress</span>
                      <span className="text-xs font-semibold text-white">{pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/20 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-white transition-all duration-700"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Quick-add button */}
                <button
                  id="add-task-btn"
                  onClick={openAddForm}
                  className="flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl bg-white text-indigo-600 hover:bg-indigo-50 active:scale-95 transition-all self-start sm:self-auto shrink-0 shadow-lg"
                >
                  <Plus size={16} />
                  New Task
                </button>
              </div>
            </div>

            {/* ── Quick-stats strip ───────────────────────────────────────── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {/* Tasks pending */}
              <div
                className="flex items-center gap-3 px-4 py-3.5 rounded-xl border"
                style={{
                  background: "var(--bg-surface)",
                  borderColor: "var(--border-default)",
                  boxShadow: "var(--shadow-card)",
                }}
              >
                <span className="flex items-center justify-center w-9 h-9 rounded-lg shrink-0"
                  style={{ background: "rgba(245,158,11,0.1)" }}>
                  <Clock size={18} color="#f59e0b" />
                </span>
                <div>
                  <p className="text-xs text-[var(--text-muted)] font-medium">Pending tasks</p>
                  <p className="text-lg font-bold text-[var(--text-primary)]">{pendingCount} tasks</p>
                </div>
              </div>

              {/* Completed */}
              <div
                className="flex items-center gap-3 px-4 py-3.5 rounded-xl border"
                style={{
                  background: "var(--bg-surface)",
                  borderColor: "var(--border-default)",
                  boxShadow: "var(--shadow-card)",
                }}
              >
                <span className="flex items-center justify-center w-9 h-9 rounded-lg shrink-0"
                  style={{ background: "rgba(16,185,129,0.1)" }}>
                  <CheckCircle2 size={18} color="#10b981" />
                </span>
                <div>
                  <p className="text-xs text-[var(--text-muted)] font-medium">Completed</p>
                  <p className="text-lg font-bold text-[var(--text-primary)]">{completedCount} tasks</p>
                </div>
              </div>
            </div>

            {/* ── Stat Overview Cards ─────────────────────────────────────── */}
            <div className="mb-8">
              <DashboardCards tasks={tasks} />
            </div>

            {/* ── "Next up" spotlight (if there's a pending task) ─────────── */}
            {nextUp && !initialLoad && (
              <div
                className="flex flex-col sm:flex-row sm:items-center gap-4 px-5 py-4 mb-6 rounded-xl border"
                style={{
                  background: "var(--bg-surface)",
                  borderColor: "rgba(99,102,241,0.3)",
                  boxShadow: "0 0 0 1px rgba(99,102,241,0.1)",
                }}
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <span
                    className="flex items-center justify-center w-9 h-9 rounded-xl shrink-0"
                    style={{ background: "rgba(99,102,241,0.1)" }}
                  >
                    <ArrowRight size={16} color="var(--brand-primary)" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide mb-0.5">
                      Next up
                    </p>
                    <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                      {nextUp.title}
                    </p>
                    <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                      {nextUp.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => openEditForm(nextUp)}
                    className="px-3.5 py-1.5 text-xs font-semibold text-white rounded-lg hover:opacity-90 active:scale-95 transition-all"
                    style={{ background: "var(--brand-gradient)" }}
                  >
                    Start task
                  </button>
                </div>
              </div>
            )}

            {/* ── Task Section Header ──────────────────────────────────────── */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
              <div>
                <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                  Task Board
                  {!initialLoad && filteredTasks.length > 0 && (
                    <span className="ml-2 px-2 py-0.5 text-xs font-medium rounded-full bg-[var(--bg-elevated)] text-[var(--text-muted)]">
                      {filteredTasks.length}
                    </span>
                  )}
                </h2>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  {hasActiveFilters
                    ? `Showing ${filteredTasks.length} of ${tasks.length} tasks`
                    : "All tasks across your workspace"}
                </p>
              </div>

              {/* Filter dropdown */}
              <div className="relative self-start sm:self-auto">
                <label htmlFor="task-filter" className="sr-only">
                  Filter tasks
                </label>
                <select
                  id="task-filter"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value as FilterValue)}
                  className={[
                    "appearance-none pl-3.5 pr-9 py-2 text-sm rounded-xl cursor-pointer font-medium",
                    "bg-[var(--bg-surface)] text-[var(--text-primary)]",
                    "border border-[var(--border-default)]",
                    "focus:ring-2 focus:ring-indigo-500/20 focus:border-[var(--border-focus)]",
                    "shadow-sm",
                  ].join(" ")}
                >
                  {FILTER_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={14}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none"
                />
              </div>
            </div>

            {/* ── Task Grid ────────────────────────────────────────────────── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {initialLoad ? (
                Array.from({ length: 9 }).map((_, i) => <TaskSkeleton key={i} />)
              ) : filteredTasks.length === 0 ? (
                <EmptyState
                  hasSearch={hasActiveFilters}
                  onClear={clearFilters}
                  onAddTask={openAddForm}
                />
              ) : (
                filteredTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={openEditForm}
                    onDelete={deleteTask}
                  />
                ))
              )}
            </div>
          </div>

          {/* Footer */}
          <Footer />
        </div>
      </main>

      {/* Task form modal */}
      <TaskForm
        open={formOpen}
        editingTask={editingTask}
        loading={loading}
        onClose={() => setFormOpen(false)}
        onSave={handleSave}
      />

      {/* Toasts */}
      <Toast toasts={toasts} onDismiss={dismissToast} />

      {/* AI Assistant */}
      <AIAssistant tasks={tasks} />
    </div>
  );
}
