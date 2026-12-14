"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { useStudentProfile } from "@/components/profile/profile-provider";

const storageKey = "ola-checklist-v1";

type ChecklistContextValue = {
  completed: Set<string>;
  toggle: (taskId: string) => void;
};

const ChecklistContext = createContext<ChecklistContextValue | null>(null);

export function ChecklistProvider({ children }: { children: ReactNode }) {
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [ready, setReady] = useState(false);
  const { profile, ready: profileReady } = useStudentProfile();

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(storageKey);
      if (stored) {
        const parsed = JSON.parse(stored) as unknown;
        if (Array.isArray(parsed)) {
          setCompleted(new Set(parsed.filter((item): item is string => typeof item === "string")));
        }
      }
    } catch {
      setCompleted(new Set());
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (ready) window.localStorage.setItem(storageKey, JSON.stringify([...completed]));
  }, [completed, ready]);

  useEffect(() => {
    if (!ready || !profileReady || profile.housing !== "Estoy buscando alojamiento") return;
    setCompleted((current) => {
      if (!current.has("padron-docs")) return current;
      const next = new Set(current);
      next.delete("padron-docs");
      return next;
    });
  }, [profile.housing, profileReady, ready]);

  const value = useMemo(
    () => ({
      completed,
      toggle: (taskId: string) => {
        setCompleted((current) => {
          const next = new Set(current);
          if (next.has(taskId)) next.delete(taskId);
          else next.add(taskId);
          return next;
        });
      },
    }),
    [completed],
  );

  return <ChecklistContext.Provider value={value}>{children}</ChecklistContext.Provider>;
}

export function useChecklist() {
  const context = useContext(ChecklistContext);
  if (!context) throw new Error("useChecklist debe usarse dentro de ChecklistProvider");
  return context;
}
