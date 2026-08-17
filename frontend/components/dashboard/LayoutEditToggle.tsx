"use client";

import { RotateCcw, Save, Settings2, X } from "lucide-react";
import { useLayoutEdit } from "@/lib/layout-edit-context";

export function LayoutEditToggle() {
  const { isEditing, toggleEditing, requestSave, requestCancel, resetLayout } = useLayoutEdit();

  if (isEditing) {
    return (
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => {
            if (window.confirm("Reset every box back to its natural size and default order?")) {
              resetLayout();
            }
          }}
          title="Reset layout to defaults"
          className="flex items-center gap-1.5 rounded-[2px] border border-hairline-strong px-2.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-text-tertiary transition-colors hover:border-hairline-strong hover:text-text-primary"
        >
          <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
          Reset
        </button>
        <button
          type="button"
          onClick={requestCancel}
          title="Discard changes and exit Customize mode"
          className="flex items-center gap-1.5 rounded-[2px] border border-hairline-strong px-2.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-text-tertiary transition-colors hover:border-hairline-strong hover:text-text-primary"
        >
          <X className="h-3.5 w-3.5" strokeWidth={1.75} />
          Cancel
        </button>
        <button
          type="button"
          onClick={requestSave}
          className="flex items-center gap-1.5 rounded-[2px] border border-amber-dim bg-amber/15 px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-amber transition-colors hover:bg-amber/25"
        >
          <Save className="h-3.5 w-3.5" strokeWidth={1.75} />
          Save Layout
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleEditing}
      aria-label="Customize dashboard layout"
      title="Customize dashboard layout — drag box edges to resize"
      className="flex items-center justify-center rounded-[2px] border border-hairline-strong p-1.5 text-text-tertiary transition-colors hover:border-amber-dim hover:text-amber"
    >
      <Settings2 className="h-3.5 w-3.5" strokeWidth={1.75} />
    </button>
  );
}
