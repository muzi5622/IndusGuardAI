"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, arrayMove } from "@dnd-kit/sortable";
import { SortableBox } from "./SortableBox";
import { useLayoutEdit } from "@/lib/layout-edit-context";
import {
  DEFAULT_LAYOUT,
  loadDashboardLayout,
  saveDashboardLayout,
  type DashboardLayout,
} from "@/lib/dashboard-layout";

type ColumnKey = "primary" | "secondary";

export function DashboardGrid({ boxes }: { boxes: Record<string, ReactNode> }) {
  const { isEditing, saveSignal, cancelSignal } = useLayoutEdit();
  const [layout, setLayout] = useState<DashboardLayout>(DEFAULT_LAYOUT);
  const layoutRef = useRef(layout);
  useEffect(() => {
    layoutRef.current = layout;
  }, [layout]);
  const snapshotRef = useRef<DashboardLayout>(DEFAULT_LAYOUT);
  const isFirstSaveRef = useRef(true);
  const isFirstCancelRef = useRef(true);

  // Loaded after mount — localStorage isn't available during SSR, and
  // reading it there would also cause a hydration mismatch.
  useEffect(() => {
    queueMicrotask(() => setLayout(loadDashboardLayout()));
  }, []);

  // Reordering is live in memory while editing (dropping a box moves it
  // right away, so it's clear where it landed) but not persisted until
  // Save — matching the map's resize behavior, and what makes Cancel
  // possible at all.
  useEffect(() => {
    if (isEditing) snapshotRef.current = layoutRef.current;
  }, [isEditing]);

  useEffect(() => {
    if (isFirstSaveRef.current) {
      isFirstSaveRef.current = false;
      return;
    }
    saveDashboardLayout(layoutRef.current);
  }, [saveSignal]);

  useEffect(() => {
    if (isFirstCancelRef.current) {
      isFirstCancelRef.current = false;
      return;
    }
    setLayout(snapshotRef.current);
  }, [cancelSignal]);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  const columnOf = (id: string): ColumnKey | null => {
    if (layout.primary.includes(id)) return "primary";
    if (layout.secondary.includes(id)) return "secondary";
    return null;
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const activeId = String(active.id);
    const overId = String(over.id);
    const fromColumn = columnOf(activeId);
    const toColumn = columnOf(overId);
    if (!fromColumn || !toColumn) return;

    const next: DashboardLayout =
      fromColumn === toColumn
        ? {
            ...layout,
            [fromColumn]: arrayMove(
              layout[fromColumn],
              layout[fromColumn].indexOf(activeId),
              layout[fromColumn].indexOf(overId),
            ),
          }
        : (() => {
            const fromList = layout[fromColumn].filter((id) => id !== activeId);
            const toList = [...layout[toColumn]];
            toList.splice(toList.indexOf(overId), 0, activeId);
            return { ...layout, [fromColumn]: fromList, [toColumn]: toList };
          })();

    setLayout(next);
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <div className="flex flex-col gap-4 lg:col-span-8 lg:gap-5">
        <SortableContext items={layout.primary} strategy={verticalListSortingStrategy}>
          {layout.primary.map((id) => (
            <SortableBox key={id} id={id}>
              {boxes[id]}
            </SortableBox>
          ))}
        </SortableContext>
      </div>

      <div className="flex flex-col gap-4 lg:col-span-4 lg:gap-5">
        <SortableContext items={layout.secondary} strategy={verticalListSortingStrategy}>
          {layout.secondary.map((id) => (
            <SortableBox key={id} id={id}>
              {boxes[id]}
            </SortableBox>
          ))}
        </SortableContext>
      </div>
    </DndContext>
  );
}
