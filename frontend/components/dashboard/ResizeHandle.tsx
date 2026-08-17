"use client";

import { Separator } from "react-resizable-panels";
import { GripHorizontal, GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";

// `orientation` here is the parent Group's orientation — a "horizontal"
// Group lays panels out left-to-right, so its separator is a vertical
// bar the user drags left/right (and vice versa for "vertical").
export function ResizeHandle({ orientation }: { orientation: "horizontal" | "vertical" }) {
  const isHorizontalGroup = orientation === "horizontal";
  return (
    <Separator
      className={cn(
        "group relative flex shrink-0 items-center justify-center bg-transparent outline-none",
        isHorizontalGroup ? "w-3 cursor-col-resize" : "h-3 cursor-row-resize",
      )}
    >
      <div
        className={cn(
          "flex items-center justify-center rounded-[2px] border border-hairline-strong bg-panel-raised text-text-tertiary transition-colors",
          "group-hover:border-amber-dim group-hover:text-amber group-focus-visible:border-amber group-focus-visible:text-amber",
          isHorizontalGroup ? "h-10 w-3.5" : "h-3.5 w-10",
        )}
      >
        {isHorizontalGroup ? (
          <GripVertical className="h-3 w-3" strokeWidth={1.75} />
        ) : (
          <GripHorizontal className="h-3 w-3" strokeWidth={1.75} />
        )}
      </div>
    </Separator>
  );
}
