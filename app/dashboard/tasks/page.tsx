"use client";

import { useState, useMemo } from "react";
import PageShell from "@/components/PageShell";
import TaskCard from "@/components/TaskCard";
import TaskForm from "@/components/TaskForm";
import TaskSkeleton from "@/components/TaskSkeleton";
import Toast from "@/components/Toast";
import { useTasks } from "@/hooks/useTasks";
import { Task, TaskFormData } from "@/types/task";
import {
  Plus,
  CheckSquare,
  Clock,
  CheckCircle2,
  ListFilter,
  LayoutGrid,
  LayoutList,
  SortAsc,
} from "lucide-react";

type ViewMode = "grid" | "list";
type SortBy = "newest" | "oldest" | "title";

export default function TasksPage() {
  const { tasks, loading, toasts, addTask, updateTask, deleteTask, dismissToast } =
    useTasks();

  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [sortBy, setSortBy] = useState<SortBy>("newest");
  const [activeTab, setActiveTab] = useState<"all" | "pending" | "completed">("all");

  const filteredTasks = useMemo(() => {
    let list = [...tasks];
    if (activeTab !== "all") list = list.filter((t) => t.status === activeTab);
    if (sortBy === "newest") list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    if (sortBy === "oldest") list.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    if (sortBy === "title") list.sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [tasks, activeTab, sortBy]);

  const counts = {
    all: tasks.length,
    pending: tasks.filter((t) => t.status === "pending").length,
    completed: tasks.filter((t) => t.status === "completed").length,
  };

  function openAddForm() { setEditingTask(null); setFormOpen(true); }
  function openEditForm(task: Task) { setEditingTask(task); setFormOpen(true); }
  function handleSave(data: TaskFormData) {
    if (editingTask) updateTask(editingTask.id, data);
    else addTask(data);
  }

  const tabs: { key: "all" | "pending" | "completed"; label: string; icon: React.ElementType; color: string }[] = [
    { key: "all", label: "All Tasks", icon: ListFilter, color: "#6366f1" },
    { key: "pending", label: "Pending", icon: Clock, color: "#f59e0b" },
    { key: "completed", label: "Completed", icon: CheckCircle2, color: "#10b981" },
  ];

  return (
    <PageShell>
      {/* ── Page Header ───────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div
              className="flex items-center justify-center w-9 h-9 rounded-xl"
              style={{ background: "rgba(99,102,241,0.12)" }}
            >
              <CheckSquare size={18} color="#6366f1" />
            </div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)] tracking-tight">
              Tasks
            </h1>
          </div>
          <p className="text-sm text-[var(--text-muted)] ml-11">
            Manage and track all your tasks in one place
          </p>
        </div>
        <button
          onClick={openAddForm}
          id="tasks-add-btn"
          className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white rounded-xl hover:opacity-90 active:scale-95 transition-all shadow-lg self-start sm:self-auto"
          style={{ background: "var(--brand-gradient)" }}
        >
          <Plus size={16} />
          New Task
        </button>
      </div>

      {/* ── Stat Pills ───────────────────────────────── */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: "Total", value: counts.all, color: "#6366f1", bg: "rgba(99,102,241,0.1)" },
          { label: "Pending", value: counts.pending, color: "#f59e0b", bg: "rgba(245,158,11,0.1)" },
          { label: "Done", value: counts.completed, color: "#10b981", bg: "rgba(16,185,129,0.1)" },
        ].map((s) => (
          <div
            key={s.label}
            className="flex items-center gap-3 p-4 rounded-xl border"
            style={{ background: "var(--bg-surface)", borderColor: "var(--border-default)" }}
          >
            <span
              className="w-3 h-3 rounded-full shrink-0"
              style={{ background: s.color, boxShadow: `0 0 8px ${s.color}` }}
            />
            <div>
              <p className="text-[10px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">{s.label}</p>
              <p className="text-xl font-bold text-[var(--text-primary)] tabular-nums">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Tabs + Controls ──────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        {/* Tabs */}
        <div
          className="flex items-center gap-1 p-1 rounded-xl"
          style={{ background: "var(--bg-elevated)" }}
        >
          {tabs.map(({ key, label, icon: Icon, color }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all"
              style={
                activeTab === key
                  ? { background: "var(--bg-surface)", color, boxShadow: "var(--shadow-card)" }
                  : { color: "var(--text-muted)" }
              }
            >
              <Icon size={13} />
              {label}
              <span
                className="ml-0.5 px-1.5 py-0.5 text-[10px] font-bold rounded-full"
                style={
                  activeTab === key
                    ? { background: color + "22", color }
                    : { background: "var(--bg-surface)", color: "var(--text-muted)" }
                }
              >
                {counts[key]}
              </span>
            </button>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Sort */}
          <div className="relative flex items-center">
            <SortAsc size={14} className="absolute left-2.5 text-[var(--text-muted)] pointer-events-none" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortBy)}
              className="pl-7 pr-3 py-1.5 text-xs font-medium rounded-lg cursor-pointer border"
              style={{
                background: "var(--bg-surface)",
                color: "var(--text-primary)",
                borderColor: "var(--border-default)",
              }}
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="title">A–Z</option>
            </select>
          </div>

          {/* View toggle */}
          <div
            className="flex items-center gap-0.5 p-1 rounded-lg"
            style={{ background: "var(--bg-elevated)" }}
          >
            <button
              onClick={() => setViewMode("grid")}
              className="p-1.5 rounded-md transition-all"
              style={viewMode === "grid" ? { background: "var(--bg-surface)", color: "#6366f1" } : { color: "var(--text-muted)" }}
              aria-label="Grid view"
            >
              <LayoutGrid size={15} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className="p-1.5 rounded-md transition-all"
              style={viewMode === "list" ? { background: "var(--bg-surface)", color: "#6366f1" } : { color: "var(--text-muted)" }}
              aria-label="List view"
            >
              <LayoutList size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* ── Task Grid / List ─────────────────────────── */}
      <div
        className={
          viewMode === "grid"
            ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
            : "flex flex-col gap-3"
        }
      >
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <TaskSkeleton key={i} />)
          : filteredTasks.length === 0
          ? (
            <div
              className="col-span-full flex flex-col items-center justify-center py-20 rounded-2xl border border-dashed"
              style={{ background: "var(--bg-surface)", borderColor: "var(--border-default)" }}
            >
              <div className="w-14 h-14 flex items-center justify-center rounded-2xl mb-4" style={{ background: "rgba(99,102,241,0.1)" }}>
                <CheckSquare size={28} color="#6366f1" strokeWidth={1.5} />
              </div>
              <p className="text-base font-semibold text-[var(--text-primary)] mb-1">No tasks here</p>
              <p className="text-sm text-[var(--text-muted)] mb-5">Switch tabs or create a new task</p>
              <button
                onClick={openAddForm}
                className="px-4 py-2 text-sm font-semibold text-white rounded-xl hover:opacity-90 transition-all"
                style={{ background: "var(--brand-gradient)" }}
              >
                + New Task
              </button>
            </div>
          )
          : filteredTasks.map((task) => (
            <TaskCard key={task.id} task={task} onEdit={openEditForm} onDelete={deleteTask} />
          ))}
      </div>

      <TaskForm
        open={formOpen}
        editingTask={editingTask}
        loading={loading}
        onClose={() => setFormOpen(false)}
        onSave={handleSave}
      />
      <Toast toasts={toasts} onDismiss={dismissToast} />
    </PageShell>
  );
}
