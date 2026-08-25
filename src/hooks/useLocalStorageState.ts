"use client";

import { useEffect, useState } from "react";

/** State that hydrates from localStorage on mount and persists on every change. */
export function useLocalStorageState<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // Reads localStorage (an external system) once on mount to sync it into React state.
    // Must run post-mount, not during render, so the client's first paint still matches
    // the server-rendered HTML and avoids a hydration mismatch.
    try {
      const raw = window.localStorage.getItem(key);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw !== null) setValue(JSON.parse(raw) as T);
    } catch {
      // localStorage unavailable (private mode, etc.) — fall back to initialValue
    }
    setHydrated(true);
  }, [key]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore write failures
    }
  }, [key, value, hydrated]);

  return [value, setValue] as const;
}
