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
  const { profile, ready: profileReady } = useStudentProfile();
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!profileReady) return;
    try {
      const stored = window.localStorage.getItem(storageKey);
      if (stored) {
        const parsed = JSON.parse(stored) as unknown;
        if (Array.isArray(parsed)) {
          setCompleted(new Set(parsed.filter((item): item is string => typeof item === "string")));
          setReady(true);
          return;
        }
      }
      const initial = new Set<string>();
      if (profile.nie.startsWith("Sí")) initial.add("nie-number");
      if (profile.housing.startsWith("Sí")) initial.add("housing-confirm");
      if (profile.tie.startsWith("Sí")) initial.add("tie-review");
      if (profile.padron.startsWith("Sí")) initial.add("padron-docs");
      setCompleted(initial);
    } catch {
      setCompleted(new Set());
    }
    setReady(true);
  }, [profile, profileReady]);

  useEffect(() => {
    if (ready) window.localStorage.setItem(storageKey, JSON.stringify([...completed]));
  }, [completed, ready]);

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
