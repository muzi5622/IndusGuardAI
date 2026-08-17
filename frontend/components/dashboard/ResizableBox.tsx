"use client";

import type { ReactNode } from "react";
import { useLayoutEdit } from "@/lib/layout-edit-context";
import { useResizableHeight } from "@/lib/resizable-box";
import { cn } from "@/lib/utils";

export function ResizableBox({
  id,
  minHeight = 140,
  className,
  resizable = false,
  children,
}: {
  id: string;
  /** CSS floor on user resizing, and (for `resizable` boxes with no
   *  saved height yet) the minimum for the viewport-fit default height
   *  — see `useResizableHeight`. */
  minHeight?: number;
  className?: string;
  /** Only the map is resizable right now — everything else renders at
   *  its natural size, matching the original (pre-resize-feature)
   *  layout exactly. Still draggable to reorder either way; that's
   *  handled by the separate `SortableBox` wrapper, not this. */
  resizable?: boolean;
  children: ReactNode;
}) {
  const { isEditing, saveSignal, cancelSignal } = useLayoutEdit();
  const elRef = useResizableHeight(
    id,
    saveSignal,
    cancelSignal,
    isEditing,
    resizable ? minHeight : undefined,
    resizable,
  );

  if (!resizable) {
    return (
      <div ref={elRef} className={cn("flex flex-col rounded-[3px]", className)}>
        {children}
      </div>
    );
  }

  return (
    <div
      ref={elRef}
      style={{ minHeight }}
      className={cn(
        "flex flex-col overflow-auto rounded-[3px]",
        isEditing
          ? "resize-y outline outline-2 outline-dashed outline-amber-dim outline-offset-2"
          : "resize-none",
        className,
      )}
    >
      {children}
    </div>
  );
}
