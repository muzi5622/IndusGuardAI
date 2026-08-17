import { Minus, TrendingDown, TrendingUp, Waves } from "lucide-react";
import {
  DISCHARGE_SITES,
  DISCHARGE_SNAPSHOT_DATE,
  DISCHARGE_SOURCE,
  type Trend,
} from "@/lib/discharge-data";
import { FLOOD_LEVEL_STYLES, formatNumber } from "@/lib/utils";

const TREND_ICON: Record<Trend, typeof TrendingUp> = {
  up: TrendingUp,
  down: TrendingDown,
  steady: Minus,
};

export function DischargePanel() {
  return (
    <div className="animate-rise-in rounded-[3px] border border-hairline bg-panel-raised" style={{ animationDelay: "340ms" }}>
      <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
        <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-text-secondary">
          <Waves className="h-3.5 w-3.5 text-amber" strokeWidth={1.75} />
          River Discharge
        </span>
        <span className="rounded-[2px] border border-amber-dim px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-amber">
          Official Record
        </span>
      </div>

      <p className="border-b border-hairline px-5 py-2 text-[10px] leading-relaxed text-text-tertiary">
        {DISCHARGE_SOURCE} — snapshot captured {DISCHARGE_SNAPSHOT_DATE}, not a live feed.
      </p>

      <ul className="max-h-96 divide-y divide-hairline overflow-auto">
        {DISCHARGE_SITES.map((site) => {
          const style = FLOOD_LEVEL_STYLES[site.level];
          const CurrentTrendIcon = TREND_ICON[site.currentTrend];
          return (
            <li
              key={`${site.name}-${site.river}`}
              className="flex flex-col gap-1.5 px-5 py-3"
              style={{ borderLeft: `3px solid ${style.color}` }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-sm font-medium text-text-primary">
                  {site.name} <span className="text-text-tertiary">({site.river})</span>
                </span>
                <span
                  className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em]"
                  style={{ color: style.color }}
                >
                  {site.level}
                </span>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs text-text-secondary">
                <CurrentTrendIcon className="h-3 w-3" style={{ color: style.color }} strokeWidth={2} />
                <span className="font-medium text-text-primary">
                  {formatNumber(site.currentDischarge)}
                </span>
                <span className="text-text-tertiary">cusecs · prior {formatNumber(site.priorDischarge)}</span>
              </div>

              {site.maxPeak && (
                <div className="text-[10px] text-text-tertiary">
                  Max peak: {formatNumber(site.maxPeak.dischargeCusecs)} cusecs ({site.maxPeak.level}) on{" "}
                  {new Date(`${site.maxPeak.date}T00:00:00`).toLocaleDateString("en-US", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
