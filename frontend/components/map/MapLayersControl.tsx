"use client";

import { RefreshCw, Route, Users } from "lucide-react";
import { densityLegend, NO_DATA_COLOR } from "@/lib/population";
import type { RoadsStatus } from "./RoadsLayer";
import { cn } from "@/lib/utils";

const ROADS_STATUS_LABEL: Record<RoadsStatus, string> = {
  loading: "Loading roads…",
  done: "",
  error: "Roads unavailable — try again",
  "too-large": "Zoom in further to load roads for this view",
};

function ToggleButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex items-center gap-1.5 rounded-[2px] border px-2.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] transition-colors",
        active
          ? "border-amber-dim bg-amber/15 text-amber"
          : "border-hairline-strong text-text-secondary hover:text-text-primary",
      )}
    >
      {icon}
      {label}
    </button>
  );
}

export function MapLayersControl({
  showPopulation,
  onTogglePopulation,
  showRoads,
  onToggleRoads,
  roadsStatus,
  roadsCounts,
  onRefreshRoads,
}: {
  showPopulation: boolean;
  onTogglePopulation: () => void;
  showRoads: boolean;
  onToggleRoads: () => void;
  roadsStatus: RoadsStatus | null;
  roadsCounts: { roads: number; bridges: number };
  onRefreshRoads: () => void;
}) {
  return (
    <div className="absolute bottom-3 left-3 z-[1000] flex flex-col items-start gap-1.5">
      <div className="flex gap-1.5 rounded-[2px] border border-hairline-strong bg-panel-raised/95 p-1.5 shadow-lg backdrop-blur-sm">
        <ToggleButton
          active={showPopulation}
          onClick={onTogglePopulation}
          icon={<Users className="h-3 w-3" strokeWidth={1.75} />}
          label="Population"
        />
        <ToggleButton
          active={showRoads}
          onClick={onToggleRoads}
          icon={<Route className="h-3 w-3" strokeWidth={1.75} />}
          label="Roads & Bridges"
        />
      </div>

      {showPopulation && (
        <div className="flex flex-wrap items-center gap-2 rounded-[2px] border border-hairline-strong bg-panel-raised/95 px-2.5 py-1.5 font-mono text-[9px] text-text-tertiary shadow-lg backdrop-blur-sm">
          <span className="uppercase tracking-wider text-text-secondary">People/km²</span>
          {densityLegend().map((b) => (
            <span key={b.label} className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-sm" style={{ backgroundColor: b.color }} />
              {b.label}
            </span>
          ))}
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-sm" style={{ backgroundColor: NO_DATA_COLOR }} />
            No data
          </span>
        </div>
      )}

      {showRoads && (
        <div className="flex items-center gap-2 rounded-[2px] border border-hairline-strong bg-panel-raised/95 px-2.5 py-1.5 font-mono text-[9px] text-text-tertiary shadow-lg backdrop-blur-sm">
          {roadsStatus === "done" ? (
            <span className="text-text-secondary">
              {roadsCounts.roads} roads · {roadsCounts.bridges} bridges in view
            </span>
          ) : (
            <span>{roadsStatus ? ROADS_STATUS_LABEL[roadsStatus] : ""}</span>
          )}
          <button
            type="button"
            onClick={onRefreshRoads}
            className="flex items-center gap-1 text-amber transition-colors hover:text-amber/80"
          >
            <RefreshCw className="h-2.5 w-2.5" strokeWidth={2} />
            Refresh view
          </button>
        </div>
      )}
    </div>
  );
}
