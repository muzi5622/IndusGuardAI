"use client";

import { useMemo, useState } from "react";
import { MapPin, Search } from "lucide-react";
import { loadAdminBoundaries, type AdminBoundaryFeature } from "@/lib/boundaries";

export function BoundarySearch({ onSelect }: { onSelect: (feature: AdminBoundaryFeature) => void }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [boundaries, setBoundaries] = useState<AdminBoundaryFeature[] | null>(null);
  const [loading, setLoading] = useState(false);

  const ensureLoaded = () => {
    if (boundaries || loading) return;
    setLoading(true);
    loadAdminBoundaries()
      .then(setBoundaries)
      .finally(() => setLoading(false));
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!boundaries || q.length === 0) return [];
    return boundaries
      .filter((f) => f.properties.shapeName.toLowerCase().includes(q))
      .sort((a, b) => {
        const aStarts = a.properties.shapeName.toLowerCase().startsWith(q) ? 0 : 1;
        const bStarts = b.properties.shapeName.toLowerCase().startsWith(q) ? 0 : 1;
        if (aStarts !== bStarts) return aStarts - bStarts;
        return a.properties.shapeName.localeCompare(b.properties.shapeName);
      })
      .slice(0, 8);
  }, [boundaries, query]);

  return (
    <div className="absolute left-3 top-3 z-[1000] w-60">
      <div className="flex items-center gap-2 rounded-[2px] border border-hairline-strong bg-panel-raised/95 px-2.5 py-1.5 shadow-lg backdrop-blur-sm">
        <Search className="h-3.5 w-3.5 shrink-0 text-text-tertiary" strokeWidth={1.75} />
        <input
          type="text"
          autoComplete="off"
          value={query}
          onFocus={() => {
            ensureLoaded();
            setOpen(true);
          }}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          placeholder="Jump to district or province…"
          className="w-full bg-transparent font-mono text-[11px] text-text-primary placeholder:text-text-tertiary focus:outline-none"
        />
      </div>

      {open && query.trim().length > 0 && (
        <div className="mt-1 max-h-64 overflow-auto rounded-[2px] border border-hairline-strong bg-panel-raised/95 shadow-lg backdrop-blur-sm">
          {loading && (
            <p className="px-3 py-2 font-mono text-[10px] text-text-tertiary">Loading boundaries…</p>
          )}
          {!loading && results.length === 0 && (
            <p className="px-3 py-2 font-mono text-[10px] text-text-tertiary">No match</p>
          )}
          {results.map((feature) => (
            <button
              key={feature.properties.shapeID}
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                onSelect(feature);
                setQuery(feature.properties.shapeName);
                setOpen(false);
              }}
              className="flex w-full items-center justify-between gap-2 border-l-2 border-transparent px-3 py-2 text-left text-xs text-text-primary transition-colors hover:border-amber hover:bg-amber/10"
            >
              <span className="flex items-center gap-1.5 truncate">
                <MapPin className="h-3 w-3 shrink-0 text-amber" strokeWidth={1.75} />
                <span className="truncate">{feature.properties.shapeName}</span>
              </span>
              <span className="shrink-0 font-mono text-[9px] uppercase tracking-wider text-text-tertiary">
                {feature.properties.shapeType === "ADM1" ? "Province" : "District"}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
