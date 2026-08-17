"use client";

import type { ReactNode } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import { useLayoutEdit } from "@/lib/layout-edit-context";

export function SortableBox({ id, children }: { id: string; children: ReactNode }) {
  const { isEditing } = useLayoutEdit();
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
    disabled: !isEditing,
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  // No flex-grow here (not even for the map) — it fights native
  // `resize` on the same element, re-expanding it to fill the
  // container on every layout pass regardless of what was just
  // dragged to. The map instead gets a viewport-fit *default* height
  // (see useResizableHeight) to achieve "fills the screen" without it.
  return (
    <div ref={setNodeRef} style={style} className="relative flex flex-col">
      {isEditing && (
        <button
          type="button"
          {...attributes}
          {...listeners}
          aria-label={`Drag to move this box`}
          title="Drag to move this box"
          className="absolute left-1/2 top-1 z-10 flex -translate-x-1/2 cursor-grab items-center gap-1 rounded-[2px] border border-amber-dim bg-panel px-2 py-0.5 text-amber active:cursor-grabbing"
        >
          <GripVertical className="h-3 w-3" strokeWidth={1.75} />
        </button>
      )}
      {children}
    </div>
  );
}
