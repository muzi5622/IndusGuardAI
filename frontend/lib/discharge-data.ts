// Pakistan Meteorological Department — Flood Forecasting Division (FFD)
// river discharge report. Manually captured from the FFD staff dashboard
// (Cloudflare-protected, session-gated — not a published public API, so
// this is a one-time snapshot, not a live feed. See docs/02-dashboard for
// why this isn't auto-refreshed.
//
// Column semantics are inferred, not confirmed against source headers:
// `priorDischarge` = the reading without a risk badge, `currentDischarge`
// = the reading the badge is attached to (assumed to be the latest).

export type FloodLevel = "NORMAL" | "LOW" | "MEDIUM" | "HIGH" | "VERY_HIGH" | "EXCEPTIONALLY_HIGH";

export type Trend = "up" | "down" | "steady";

export interface DischargeSite {
  name: string;
  river: string;
  priorDischarge: number;
  priorTrend: Trend;
  currentDischarge: number;
  currentTrend: Trend;
  level: FloodLevel;
  maxPeak: { dischargeCusecs: number; level: FloodLevel; date: string } | null;
}

export const DISCHARGE_SNAPSHOT_DATE = "2026-08-16";
export const DISCHARGE_SOURCE = "Pakistan Meteorological Department — Flood Forecasting Division";

export const DISCHARGE_SITES: DischargeSite[] = [
  {
    name: "Chashma",
    river: "Indus",
    priorDischarge: 335396,
    priorTrend: "down",
    currentDischarge: 326596,
    currentTrend: "down",
    level: "LOW",
    maxPeak: { dischargeCusecs: 367257, level: "LOW", date: "2026-07-25" },
  },
  {
    name: "Guddu",
    river: "Indus",
    priorDischarge: 242085,
    priorTrend: "steady",
    currentDischarge: 206138,
    currentTrend: "steady",
    level: "LOW",
    maxPeak: { dischargeCusecs: 386860, level: "MEDIUM", date: "2026-07-30" },
  },
  {
    name: "Kala Bagh",
    river: "Indus",
    priorDischarge: 358384,
    priorTrend: "down",
    currentDischarge: 350244,
    currentTrend: "down",
    level: "LOW",
    maxPeak: { dischargeCusecs: 373538, level: "LOW", date: "2026-08-06" },
  },
  {
    name: "Kotri",
    river: "Indus",
    priorDischarge: 157209,
    priorTrend: "steady",
    currentDischarge: 114904,
    currentTrend: "steady",
    level: "NORMAL",
    maxPeak: { dischargeCusecs: 142486, level: "NORMAL", date: "2026-08-07" },
  },
  {
    name: "Nowshera",
    river: "Indus",
    priorDischarge: 31100,
    priorTrend: "down",
    currentDischarge: 31100,
    currentTrend: "down",
    level: "NORMAL",
    maxPeak: { dischargeCusecs: 78500, level: "LOW", date: "2026-07-23" },
  },
  {
    name: "Sukkur",
    river: "Indus",
    priorDischarge: 170900,
    priorTrend: "steady",
    currentDischarge: 116880,
    currentTrend: "steady",
    level: "NORMAL",
    maxPeak: { dischargeCusecs: 314764, level: "LOW", date: "2026-08-01" },
  },
  {
    name: "Tarbela Dam",
    river: "Indus",
    priorDischarge: 256000,
    priorTrend: "down",
    currentDischarge: 251900,
    currentTrend: "down",
    level: "LOW",
    maxPeak: { dischargeCusecs: 288500, level: "LOW", date: "2026-08-15" },
  },
  {
    name: "Taunsa",
    river: "Indus",
    priorDischarge: 334180,
    priorTrend: "up",
    currentDischarge: 313780,
    currentTrend: "up",
    level: "LOW",
    maxPeak: { dischargeCusecs: 366038, level: "LOW", date: "2026-07-27" },
  },
  {
    name: "Nowshera",
    river: "Kabul",
    priorDischarge: 31100,
    priorTrend: "down",
    currentDischarge: 31100,
    currentTrend: "down",
    level: "NORMAL",
    maxPeak: { dischargeCusecs: 78500, level: "LOW", date: "2026-07-23" },
  },
  {
    name: "Mangla Dam",
    river: "Jhelum",
    priorDischarge: 22000,
    priorTrend: "up",
    currentDischarge: 7000,
    currentTrend: "steady",
    level: "NORMAL",
    maxPeak: { dischargeCusecs: 81534, level: "LOW", date: "2026-06-23" },
  },
  {
    name: "New Rasul",
    river: "Jhelum",
    priorDischarge: 4430,
    priorTrend: "down",
    currentDischarge: 0,
    currentTrend: "steady",
    level: "NORMAL",
    maxPeak: { dischargeCusecs: 41380, level: "NORMAL", date: "2026-06-25" },
  },
  {
    name: "Panjnad",
    river: "Jhelum",
    priorDischarge: 45921,
    priorTrend: "up",
    currentDischarge: 31271,
    currentTrend: "steady",
    level: "NORMAL",
    maxPeak: null,
  },
];
