import type { Selection } from "./area-context";

const STORAGE_KEY = "indusguard.lastSelection";

export function loadLastSelection(): Selection | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Selection) : null;
  } catch {
    return null;
  }
}

// Only "named" selections (boundary/saved) are worth remembering across
// reloads — an in-progress hand-drawn shape is deliberately ephemeral
// unless the user explicitly saves it, so a drawn (or null) selection
// here is left as a no-op rather than clearing whatever was last known.
export function persistLastSelection(selection: Selection | null): void {
  if (typeof window === "undefined" || !selection || selection.source === "drawn") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(selection));
}

export function clearLastSelection(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}
