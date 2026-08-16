import type { Feature } from "geojson";

export interface SavedArea {
  id: string;
  name: string;
  feature: Feature;
  createdAt: number;
}

const STORAGE_KEY = "indusguard.savedAreas";

export function loadSavedAreas(): SavedArea[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persist(areas: SavedArea[]): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(areas));
}

// crypto.randomUUID() only exists in secure contexts (HTTPS or
// localhost) — this dashboard is served over plain HTTP via the VM's
// public IP, so it's unavailable there. This ID is just a localStorage
// key, not security-sensitive, so a plain unique-enough string is fine.
function generateId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function saveArea(name: string, feature: Feature): SavedArea {
  const area: SavedArea = {
    id: generateId(),
    name,
    feature,
    createdAt: Date.now(),
  };
  persist([...loadSavedAreas(), area]);
  return area;
}

export function deleteSavedArea(id: string): void {
  persist(loadSavedAreas().filter((a) => a.id !== id));
}
