import type { PriorityLevel, RiskLevel } from "./types";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

export const RISK_STYLES: Record<RiskLevel, { color: string; bg: string }> = {
  LOW: { color: "var(--risk-low)", bg: "color-mix(in srgb, var(--risk-low) 14%, transparent)" },
  MODERATE: {
    color: "var(--risk-moderate)",
    bg: "color-mix(in srgb, var(--risk-moderate) 14%, transparent)",
  },
  HIGH: { color: "var(--risk-high)", bg: "color-mix(in srgb, var(--risk-high) 14%, transparent)" },
  EXTREME: {
    color: "var(--risk-extreme)",
    bg: "color-mix(in srgb, var(--risk-extreme) 14%, transparent)",
  },
};

export const PRIORITY_STYLES: Record<PriorityLevel, { color: string; bg: string }> = {
  LOW: RISK_STYLES.LOW,
  MODERATE: RISK_STYLES.MODERATE,
  HIGH: RISK_STYLES.HIGH,
  CRITICAL: RISK_STYLES.EXTREME,
};
