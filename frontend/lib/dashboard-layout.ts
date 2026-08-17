export interface DashboardLayout {
  primary: string[];
  secondary: string[];
}

const STORAGE_KEY = "indusguard.dashboardLayout";

// Map gets the full main column to itself (fills down to the screen's
// bottom edge — see useResizableHeight); risk/stats, weather, priority,
// and discharge stack in the sidebar. This is the arrangement every new
// visitor sees until they customize and save their own.
export const DEFAULT_LAYOUT: DashboardLayout = {
  primary: ["map-panel"],
  secondary: ["stats-row", "weather-panel", "priority-panel", "discharge-panel"],
};

function isValidLayout(value: unknown): value is DashboardLayout {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return Array.isArray(v.primary) && Array.isArray(v.secondary);
}

export function loadDashboardLayout(): DashboardLayout {
  if (typeof window === "undefined") return DEFAULT_LAYOUT;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_LAYOUT;
    const parsed = JSON.parse(raw);
    return isValidLayout(parsed) ? parsed : DEFAULT_LAYOUT;
  } catch {
    return DEFAULT_LAYOUT;
  }
}

export function saveDashboardLayout(layout: DashboardLayout): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(layout));
}
