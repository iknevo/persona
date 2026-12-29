import { useCallback, useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
// Used when the browser blocks localStorage, so the page still works until it is closed.
const memory = new Map<string, string>();

export function readLocal(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return memory.get(key) ?? null;
  }
}

export function writeLocal(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    if (value === null) memory.delete(key);
    else memory.set(key, value);
  }
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  window.addEventListener("storage", notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
}

/** The stored string, null if absent, or undefined while rendering on the server. */
export function useLocal(key: string): string | null | undefined {
  return useSyncExternalStore(
    subscribe,
    useCallback(() => readLocal(key), [key]),
    () => undefined,
  );
}
