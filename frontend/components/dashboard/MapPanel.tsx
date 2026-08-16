"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Bookmark, SquareDashedMousePointer } from "lucide-react";
import { RISK_STYLES } from "@/lib/utils";
import type { RiskLevel } from "@/lib/types";
import { useArea } from "@/lib/area-context";
import { BoundarySearch } from "@/components/map/BoundarySearch";
import { MapLayersControl } from "@/components/map/MapLayersControl";
import type { RoadsStatus } from "@/components/map/RoadsLayer";

const InteractiveMap = dynamic(
  () => import("@/components/map/InteractiveMap").then((m) => m.InteractiveMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center">
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-text-tertiary">
          Loading map…
        </span>
      </div>
    ),
  },
);

const LEGEND: RiskLevel[] = ["LOW", "MODERATE", "HIGH", "EXTREME"];

export function MapPanel() {
  const { selection, setSelection, saveCurrentAsArea } = useArea();
  const [analyzed, setAnalyzed] = useState(false);
  const [namingArea, setNamingArea] = useState(false);
  const [nameInput, setNameInput] = useState("");

  const [showPopulation, setShowPopulation] = useState(false);
  const [showRoads, setShowRoads] = useState(false);
  const [roadsRefreshToken, setRoadsRefreshToken] = useState(0);
  const [roadsStatus, setRoadsStatus] = useState<RoadsStatus | null>(null);
  const [roadsCounts, setRoadsCounts] = useState({ roads: 0, bridges: 0 });

  const canSave = selection?.source === "drawn";
  const highlight = selection?.source === "boundary" || selection?.source === "saved" ? selection : null;
  const selectedShapeId = selection?.source === "boundary" ? selection.feature.properties.shapeID : null;
  const highlightKey = highlight
    ? highlight.source === "boundary"
      ? highlight.feature.properties.shapeID
      : highlight.savedId
    : null;

  return (
    <div
      className="animate-rise-in relative flex min-h-[420px] flex-1 flex-col overflow-hidden rounded-[3px] border border-hairline bg-panel-raised"
      style={{ animationDelay: "160ms" }}
    >
      <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-text-secondary">
          Area Intelligence Map
        </span>
        <span className="flex items-center gap-1.5 rounded-[2px] border border-hairline-strong px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-text-tertiary">
          <SquareDashedMousePointer className="h-3 w-3" strokeWidth={1.75} />
          Draw, or search a district/province
        </span>
      </div>

      <div className="relative min-h-[280px] flex-1">
        <InteractiveMap
          activeSource={selection?.source ?? null}
          highlightFeature={highlight?.feature ?? null}
          highlightKey={highlightKey}
          showPopulation={showPopulation}
          selectedShapeId={selectedShapeId}
          showRoads={showRoads}
          roadsRefreshToken={roadsRefreshToken}
          onRoadsStatusChange={(status, counts) => {
            setRoadsStatus(status);
            setRoadsCounts(counts);
          }}
          onDrawChange={(feature) => {
            setSelection(feature ? { source: "drawn", label: "Custom Area", feature } : null);
            setAnalyzed(false);
            setNamingArea(false);
          }}
        />
        <BoundarySearch
          onSelect={(feature) => {
            setSelection({ source: "boundary", label: feature.properties.shapeName, feature });
            setAnalyzed(false);
            setNamingArea(false);
          }}
        />
        <MapLayersControl
          showPopulation={showPopulation}
          onTogglePopulation={() => setShowPopulation((v) => !v)}
          showRoads={showRoads}
          onToggleRoads={() => {
            setShowRoads((v) => !v);
            setRoadsRefreshToken((t) => t + 1);
          }}
          roadsStatus={roadsStatus}
          roadsCounts={roadsCounts}
          onRefreshRoads={() => setRoadsRefreshToken((t) => t + 1)}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline px-5 py-3">
        <div className="flex flex-wrap items-center gap-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-tertiary">
            Risk legend
          </span>
          {LEGEND.map((level) => (
            <span key={level} className="flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: RISK_STYLES[level].color }}
                aria-hidden="true"
              />
              <span className="font-mono text-[10px] uppercase tracking-wider text-text-tertiary">
                {level}
              </span>
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {canSave && (
            <button
              type="button"
              onClick={() => setNamingArea(true)}
              className="flex items-center gap-1.5 rounded-[2px] border border-hairline-strong px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-text-secondary transition-colors hover:border-amber-dim hover:text-amber"
            >
              <Bookmark className="h-3 w-3" strokeWidth={1.75} />
              Save Area
            </button>
          )}
          <button
            type="button"
            disabled={!selection}
            onClick={() => setAnalyzed(true)}
            className="rounded-[2px] border border-amber-dim bg-amber/10 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-amber transition-colors enabled:hover:bg-amber/20 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Analyze Selected Area
          </button>
        </div>
      </div>

      {namingArea && (
        <form
          className="flex items-center gap-2 border-t border-hairline px-5 py-3"
          onSubmit={(e) => {
            e.preventDefault();
            const name = nameInput.trim();
            if (!name) return;
            saveCurrentAsArea(name);
            setNameInput("");
            setNamingArea(false);
          }}
        >
          <input
            autoFocus
            type="text"
            autoComplete="off"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Name this area…"
            className="flex-1 rounded-[2px] border border-hairline-strong bg-panel px-2.5 py-1.5 font-mono text-xs text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-amber-dim"
          />
          <button
            type="submit"
            className="rounded-[2px] border border-amber-dim bg-amber/10 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-amber transition-colors hover:bg-amber/20"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => {
              setNamingArea(false);
              setNameInput("");
            }}
            className="rounded-[2px] border border-hairline-strong px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-text-tertiary transition-colors hover:text-text-primary"
          >
            Cancel
          </button>
        </form>
      )}

      {selection && (
        <div className="border-t border-hairline px-5 py-3">
          <p className="text-xs text-text-secondary">
            <span className="font-medium text-text-primary">{selection.label}</span>
            {analyzed
              ? " — captured as GeoJSON. Flood-risk analysis isn't built yet (Components 05–06) — this is just confirming the selection is ready to send."
              : " selected — click Analyze to confirm the captured geometry."}
          </p>
          {analyzed && (
            <pre className="mt-2 max-h-28 overflow-auto rounded-[2px] bg-panel px-3 py-2 font-mono text-[10px] leading-relaxed text-text-tertiary">
              {JSON.stringify(selection.feature.geometry, null, 2)}
            </pre>
          )}
        </div>
      )}
    </div>
  );
}
