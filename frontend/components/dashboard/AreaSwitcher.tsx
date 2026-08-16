"use client";

import { useState } from "react";
import { ChevronDown, MapPin, Trash2 } from "lucide-react";
import { useArea } from "@/lib/area-context";

export function AreaSwitcher({ fallbackLabel }: { fallbackLabel: string }) {
  const { selection, savedAreas, selectSavedArea, removeSavedArea } = useArea();
  const [open, setOpen] = useState(false);

  const currentLabel = selection?.label ?? fallbackLabel;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        className="flex items-center gap-1.5 rounded-[2px] border border-transparent px-1.5 py-1 text-left transition-colors hover:border-hairline-strong"
      >
        <div className="flex flex-col">
          <span className="flex items-center gap-1 text-sm font-medium text-text-primary">
            <MapPin className="h-3 w-3 shrink-0 text-amber" strokeWidth={1.75} />
            {currentLabel}
          </span>
        </div>
        <ChevronDown className="h-3 w-3 text-text-tertiary" strokeWidth={1.75} />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-[1000] mt-1 w-64 rounded-[2px] border border-hairline-strong bg-panel-raised shadow-lg">
          <p className="border-b border-hairline px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-text-tertiary">
            Saved Areas
          </p>
          {savedAreas.length === 0 ? (
            <p className="px-3 py-3 text-xs text-text-tertiary">
              No saved areas yet — draw a custom shape on the map and save it.
            </p>
          ) : (
            <ul className="max-h-56 overflow-auto">
              {savedAreas.map((area) => (
                <li
                  key={area.id}
                  className="flex items-center justify-between gap-2 border-l-2 border-transparent transition-colors hover:border-amber hover:bg-amber/10"
                >
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      selectSavedArea(area.id);
                      setOpen(false);
                    }}
                    className="flex-1 truncate px-3 py-2 text-left text-xs text-text-primary"
                  >
                    {area.name}
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${area.name}`}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => removeSavedArea(area.id)}
                    className="mr-2 shrink-0 rounded-[2px] p-1 text-text-tertiary transition-colors hover:text-risk-extreme"
                  >
                    <Trash2 className="h-3 w-3" strokeWidth={1.75} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
