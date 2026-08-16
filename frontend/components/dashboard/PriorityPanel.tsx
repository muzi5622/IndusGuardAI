import { TriangleAlert } from "lucide-react";
import type { PriorityLocation } from "@/lib/types";
import { PRIORITY_STYLES, cn } from "@/lib/utils";

export function PriorityPanel({ locations }: { locations: PriorityLocation[] }) {
  return (
    <div
      className="animate-rise-in rounded-[3px] border border-hairline bg-panel-raised"
      style={{ animationDelay: "280ms" }}
    >
      <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-text-secondary">
          Priority Response
        </span>
        <TriangleAlert className="h-4 w-4 text-amber" strokeWidth={1.75} />
      </div>

      <ul className="divide-y divide-hairline">
        {locations.map((loc) => {
          const style = PRIORITY_STYLES[loc.level];
          const isCritical = loc.level === "CRITICAL";
          return (
            <li
              key={loc.id}
              className="flex gap-3 px-5 py-4 transition-colors hover:bg-hairline"
              style={{ borderLeft: `3px solid ${style.color}` }}
            >
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-medium text-text-primary">{loc.name}</span>
                  <span className="flex items-center gap-1.5 shrink-0">
                    <span
                      className={cn("h-1.5 w-1.5 rounded-full", isCritical && "animate-pulse-ring")}
                      style={{ backgroundColor: style.color, color: style.color }}
                      aria-hidden="true"
                    />
                    <span
                      className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em]"
                      style={{ color: style.color }}
                    >
                      {loc.level}
                    </span>
                  </span>
                </div>

                <p className="text-xs text-text-secondary">{loc.recommendation}</p>

                <div className="mt-1 flex flex-wrap gap-1.5">
                  {loc.reasons.map((reason) => (
                    <span
                      key={reason}
                      className="rounded-[2px] border border-hairline px-1.5 py-0.5 text-[10px] text-text-tertiary"
                    >
                      {reason}
                    </span>
                  ))}
                </div>
              </div>

              <span
                className="font-display shrink-0 self-start text-3xl font-extrabold leading-none"
                style={{ color: style.color }}
              >
                {loc.score}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
