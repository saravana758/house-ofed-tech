"use client";

import { useState, useCallback, useEffect } from "react";
import { Project, ProjectFormData } from "@/types/project";

export type ToastMessage = {
  id: string;
  type: "success" | "error";
  message: string;
};

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [loading, setLoading] = useState(false);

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

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    fetch("/api/projects")
      .then((res) => res.json())
      .then((json) => {
        if (cancelled) return;
        if (json.success) {
          setProjects(json.data as Project[]);
        } else {
          addToast("error", json.message ?? "Failed to load projects");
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

  const addProject = useCallback(
    async (data: ProjectFormData) => {
      setLoading(true);
      try {
        const res = await fetch("/api/projects", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        const json = await res.json();
        if (json.success) {
          setProjects((prev) => [json.data as Project, ...prev]);
          addToast("success", "Project created successfully!");
        } else {
          addToast("error", json.message ?? "Failed to create project");
        }
      } catch {
        addToast("error", "Network error — please try again");
      } finally {
        setLoading(false);
      }
    },
    [addToast]
  );

  return {
    projects,
    loading,
    toasts,
    addProject,
    dismissToast,
  };
}
