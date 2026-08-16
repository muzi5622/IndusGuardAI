"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { Feature } from "geojson";
import { loadAdminBoundaries, type AdminBoundaryFeature } from "./boundaries";
import { deleteSavedArea, loadSavedAreas, saveArea, type SavedArea } from "./saved-areas";
import { clearLastSelection, loadLastSelection, persistLastSelection } from "./last-selection";

export type Selection =
  | { source: "drawn"; label: string; feature: Feature }
  | { source: "boundary"; label: string; feature: AdminBoundaryFeature }
  | { source: "saved"; label: string; feature: Feature; savedId: string };

interface AreaContextValue {
  selection: Selection | null;
  setSelection: (selection: Selection | null) => void;
  savedAreas: SavedArea[];
  saveCurrentAsArea: (name: string) => void;
  removeSavedArea: (id: string) => void;
  selectSavedArea: (id: string) => void;
}

const AreaContext = createContext<AreaContextValue | null>(null);

// Matches the header's old static fallback label — first-ever visit (no
// persisted selection yet) now actually selects this district instead of
// just showing its name with nothing highlighted on the map.
const DEFAULT_DISTRICT_NAME = "Swat";

export function AreaProvider({ children }: { children: ReactNode }) {
  const [selection, setSelectionRaw] = useState<Selection | null>(null);
  const [savedAreas, setSavedAreas] = useState<SavedArea[]>([]);

  const updateSelection = useCallback((next: Selection | null) => {
    setSelectionRaw(next);
    persistLastSelection(next);
  }, []);

  useEffect(() => {
    queueMicrotask(() => setSavedAreas(loadSavedAreas()));
  }, []);

  // Restore whatever boundary/saved area was last open, or — on a truly
  // fresh visit — default to Swat so the header and the map agree from
  // the start instead of the bar naming a place nothing highlights.
  useEffect(() => {
    const last = loadLastSelection();
    if (last) {
      queueMicrotask(() => setSelectionRaw(last));
      return;
    }
    loadAdminBoundaries().then((features) => {
      const swat = features.find(
        (f) => f.properties.shapeType === "ADM2" && f.properties.shapeName === DEFAULT_DISTRICT_NAME,
      );
      if (swat) {
        updateSelection({ source: "boundary", label: swat.properties.shapeName, feature: swat });
      }
    });
  }, [updateSelection]);

  const saveCurrentAsArea = useCallback(
    (name: string) => {
      if (!selection || selection.source === "saved") return;
      const area = saveArea(name, selection.feature);
      setSavedAreas(loadSavedAreas());
      updateSelection({ source: "saved", label: area.name, feature: area.feature, savedId: area.id });
    },
    [selection, updateSelection],
  );

  const removeSavedArea = useCallback(
    (id: string) => {
      deleteSavedArea(id);
      setSavedAreas(loadSavedAreas());
      if (selection?.source === "saved" && selection.savedId === id) {
        setSelectionRaw(null);
        clearLastSelection();
      }
    },
    [selection],
  );

  const selectSavedArea = useCallback(
    (id: string) => {
      const area = loadSavedAreas().find((a) => a.id === id);
      if (!area) return;
      updateSelection({ source: "saved", label: area.name, feature: area.feature, savedId: area.id });
    },
    [updateSelection],
  );

  return (
    <AreaContext.Provider
      value={{
        selection,
        setSelection: updateSelection,
        savedAreas,
        saveCurrentAsArea,
        removeSavedArea,
        selectSavedArea,
      }}
    >
      {children}
    </AreaContext.Provider>
  );
}

export function useArea(): AreaContextValue {
  const ctx = useContext(AreaContext);
  if (!ctx) throw new Error("useArea must be used within an AreaProvider");
  return ctx;
}
