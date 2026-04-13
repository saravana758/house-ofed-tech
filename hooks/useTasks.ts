"use client";

import { useState, useCallback, useEffect } from "react";
import { Task, TaskFormData } from "@/types/task";

export type ToastMessage = {
  id: string;
  type: "success" | "error";
  message: string;
};

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [loading, setLoading] = useState(false);

  /* ─── Toast helpers ───────────────────────────────────────────── */
  const addToast = useCallback((type: "success" | "error", message: string) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  /* ─── Fetch all tasks on mount ────────────────────────────────── */
  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    fetch("/api/tasks")
      .then((res) => res.json())
      .then((json) => {
        if (cancelled) return;
        if (json.success) {
          setTasks(json.data as Task[]);
        } else {
          addToast("error", json.message ?? "Failed to load tasks");
        }
      })
      .catch(() => {
        if (!cancelled) addToast("error", "Could not connect to the server");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [addToast]);

  /* ─── Create ──────────────────────────────────────────────────── */
  const addTask = useCallback(
    async (data: TaskFormData) => {
      setLoading(true);
      try {
        const res = await fetch("/api/tasks", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        const json = await res.json();
        if (json.success) {
          setTasks((prev) => [json.data as Task, ...prev]);
          addToast("success", "Task created successfully!");
        } else {
          addToast("error", json.message ?? "Failed to create task");
        }
      } catch {
        addToast("error", "Network error — please try again");
      } finally {
        setLoading(false);
      }
    },
    [addToast]
  );

  /* ─── Update ──────────────────────────────────────────────────── */
  const updateTask = useCallback(
    async (id: string, data: TaskFormData) => {
      setLoading(true);
      try {
        const res = await fetch(`/api/tasks/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        const json = await res.json();
        if (json.success) {
          setTasks((prev) =>
            prev.map((t) => (t.id === id ? (json.data as Task) : t))
          );
          addToast("success", "Task updated successfully!");
        } else {
          addToast("error", json.message ?? "Failed to update task");
        }
      } catch {
        addToast("error", "Network error — please try again");
      } finally {
        setLoading(false);
      }
    },
    [addToast]
  );

  /* ─── Delete ──────────────────────────────────────────────────── */
  const deleteTask = useCallback(
    async (id: string) => {
      // Optimistic removal
      setTasks((prev) => prev.filter((t) => t.id !== id));
      try {
        const res = await fetch(`/api/tasks/${id}`, { method: "DELETE" });
        const json = await res.json();
        if (!json.success) {
          // Rollback is not trivial without caching old list; just show error
          addToast("error", json.message ?? "Failed to delete task");
        } else {
          addToast("success", "Task deleted.");
        }
      } catch {
        addToast("error", "Network error — task may not have been deleted");
      }
    },
    [addToast]
  );

  return {
    tasks,
    loading,
    toasts,
    addTask,
    updateTask,
    deleteTask,
    dismissToast,
  };
}
