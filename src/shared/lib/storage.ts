/**
 * Thin, failure-tolerant wrapper around localStorage. Storage can throw
 * (Safari private mode, quota, disabled cookies) and is absent on the server,
 * so callers get `null` instead of exceptions and validate the parsed shape.
 */

const isBrowser = (): boolean => typeof window !== 'undefined';

export function readStorage<T>(key: string, isValid: (value: unknown) => value is T): T | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return null;
    const parsed: unknown = JSON.parse(raw);
    return isValid(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function writeStorage(key: string, value: unknown): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Persisting is best-effort: the in-memory state stays the source of truth.
  }
}
