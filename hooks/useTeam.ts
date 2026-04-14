"use client";

import { useState, useCallback, useEffect } from "react";
import { TeamMember, TeamMemberFormData } from "@/types/team";

export type ToastMessage = {
  id: string;
  type: "success" | "error";
  message: string;
};

export function useTeam() {
  const [members, setMembers] = useState<TeamMember[]>([]);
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

    fetch("/api/team")
      .then((res) => res.json())
      .then((json) => {
        if (cancelled) return;
        if (json.success) {
          setMembers(json.data as TeamMember[]);
        } else {
          addToast("error", json.message ?? "Failed to load team members");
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

  const addMember = useCallback(
    async (data: TeamMemberFormData) => {
      setLoading(true);
      try {
        const res = await fetch("/api/team", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        const json = await res.json();
        if (json.success) {
          setMembers((prev) => [json.data as TeamMember, ...prev]);
          addToast("success", "Member added successfully!");
        } else {
          addToast("error", json.message ?? "Failed to add member");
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
    members,
    loading,
    toasts,
    addMember,
    dismissToast,
  };
}
