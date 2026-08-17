"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

interface LayoutEditContextValue {
  isEditing: boolean;
  toggleEditing: () => void;
  /** Increments each time "Save Layout" is clicked — resizable/sortable
   *  boxes watch this to know when to commit their current state. */
  saveSignal: number;
  requestSave: () => void;
  /** Increments each time "Cancel" is clicked — resizable/sortable boxes
   *  watch this to revert to whatever they were when edit mode was
   *  last entered (not the same as Reset, which goes to defaults). */
  cancelSignal: number;
  requestCancel: () => void;
  /** Clears every box's saved height and the saved box order, then
   *  reloads — a clean way back to "natural size, default order"
   *  without needing devtools. */
  resetLayout: () => void;
}

const LayoutEditContext = createContext<LayoutEditContextValue | null>(null);

export function LayoutEditProvider({ children }: { children: ReactNode }) {
  const [isEditing, setIsEditing] = useState(false);
  const [saveSignal, setSaveSignal] = useState(0);
  const [cancelSignal, setCancelSignal] = useState(0);

  const toggleEditing = useCallback(() => setIsEditing((v) => !v), []);
  const requestSave = useCallback(() => {
    setSaveSignal((v) => v + 1);
    setIsEditing(false);
  }, []);
  const requestCancel = useCallback(() => {
    setCancelSignal((v) => v + 1);
    setIsEditing(false);
  }, []);

  const resetLayout = useCallback(() => {
    const keysToRemove: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (key?.startsWith("indusguard.boxHeight.") || key === "indusguard.dashboardLayout") {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((key) => window.localStorage.removeItem(key));
    window.location.reload();
  }, []);

  return (
    <LayoutEditContext.Provider
      value={{
        isEditing,
        toggleEditing,
        saveSignal,
        requestSave,
        cancelSignal,
        requestCancel,
        resetLayout,
      }}
    >
      {children}
    </LayoutEditContext.Provider>
  );
}

export function useLayoutEdit(): LayoutEditContextValue {
  const ctx = useContext(LayoutEditContext);
  if (!ctx) throw new Error("useLayoutEdit must be used within a LayoutEditProvider");
  return ctx;
}
