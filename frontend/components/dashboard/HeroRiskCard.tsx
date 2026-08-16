"use client";

import type { RiskLevel } from "@/lib/types";
import { RISK_STYLES } from "@/lib/utils";
import { useCountUp } from "@/lib/use-count-up";

export function HeroRiskCard({ score, level }: { score: number; level: RiskLevel }) {
  const animated = useCountUp(score);
  const style = RISK_STYLES[level];

  return (
    <div
      className="animate-rise-in relative flex flex-col justify-between overflow-hidden rounded-[3px] border border-hairline bg-panel-raised p-6"
      style={{ animationDelay: "80ms", borderLeft: `4px solid ${style.color}` }}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-text-secondary">
          Flood Risk
        </span>
        <span
          className="rounded-[2px] px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]"
          style={{ color: style.color, backgroundColor: style.bg }}
        >
          {level}
        </span>
      </div>

      <div className="mt-4 flex items-baseline gap-2">
        <span
          className="font-display text-[6.5rem] font-black leading-[0.85] tracking-tight sm:text-[7.5rem]"
          style={{ color: style.color }}
        >
          {animated}
        </span>
        <span className="font-display text-3xl font-bold text-text-tertiary">/100</span>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-text-tertiary">
        AI-assisted flood risk estimate — not a guaranteed prediction.
      </p>
    </div>
  );
}
