"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

export type StudentProfile = {
  nationality: string;
  nationalityOther: string;
  spanishCitizenship: string;
  arrival: string;
  situation: string;
  housing: string;
  nie: string;
  tie: string;
  padron: string;
};

const storageKey = "ola-student-profile-v1";

const emptyProfile: StudentProfile = {
  nationality: "",
  nationalityOther: "",
  spanishCitizenship: "",
  arrival: "",
  situation: "",
  housing: "",
  nie: "",
  tie: "",
  padron: "",
};

type ProfileContextValue = {
  profile: StudentProfile;
  ready: boolean;
  saveProfile: (profile: StudentProfile) => void;
};

const ProfileContext = createContext<ProfileContextValue | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<StudentProfile>(emptyProfile);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(storageKey);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<StudentProfile>;
        setProfile({ ...emptyProfile, ...parsed });
      }
    } catch {
      window.localStorage.removeItem(storageKey);
    }
    setReady(true);
  }, []);

  const saveProfile = useCallback((nextProfile: StudentProfile) => {
    setProfile(nextProfile);
    window.localStorage.setItem(storageKey, JSON.stringify(nextProfile));
  }, []);

  const value = useMemo(() => ({ profile, ready, saveProfile }), [profile, ready, saveProfile]);
  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useStudentProfile() {
  const context = useContext(ProfileContext);
  if (!context) throw new Error("useStudentProfile debe usarse dentro de ProfileProvider");
  return context;
}

