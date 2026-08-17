import { Clock, Radar } from "lucide-react";
import type { IncidentSummary } from "@/lib/types";
import { cn } from "@/lib/utils";
import { AreaSwitcher } from "./AreaSwitcher";
import { LiveClock } from "./LiveClock";
import { LayoutEditToggle } from "./LayoutEditToggle";

const STATUS_COLOR: Record<IncidentSummary["status"], string> = {
  ACTIVE: "var(--risk-extreme)",
  MONITORING: "var(--risk-moderate)",
  RESOLVED: "var(--risk-low)",
};

export function Header({ incident }: { incident: IncidentSummary }) {
  return (
    <header className="animate-rise-in relative z-10 flex flex-col gap-4 border-b border-hairline bg-panel/80 px-6 py-5 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <div className="flex items-center gap-3">
        <Radar className="h-7 w-7 shrink-0 text-amber" strokeWidth={1.5} />
        <div>
          <h1 className="font-display text-2xl font-extrabold uppercase leading-none tracking-wide text-text-primary sm:text-3xl">
            IndusGuard <span className="text-amber">AI</span>
          </h1>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.28em] text-text-tertiary">
            Predict · Assess · Respond
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <AreaSwitcher fallbackLabel={incident.location} />

        <div className="flex items-center gap-2 rounded-[2px] border border-hairline-strong bg-panel-raised px-2.5 py-1.5">
          <span
            className="animate-pulse-ring h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: STATUS_COLOR[incident.status], color: STATUS_COLOR[incident.status] }}
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-text-primary">
            {incident.status}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-text-tertiary">
          <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
          <LiveClock />
        </div>

        {incident.isDemoData && (
          <span
            className={cn(
              "rounded-[2px] border px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em]",
              "border-amber-dim text-amber",
            )}
          >
            Demo Data
          </span>
        )}

        <LayoutEditToggle />
      </div>
    </header>
  );
}
