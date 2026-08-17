"use client";

import { useEffect, useRef } from "react";

const STORAGE_PREFIX = "indusguard.boxHeight.";

/**
 * Persists a box's user-resized height across reloads, committed only
 * when `saveSignal` changes (not on every drag) — "Customize Layout" is
 * an explicit mode: adjust freely, then Save (or Cancel to revert).
 *
 * Height is applied imperatively via the ref (`el.style.height = ...`),
 * never through a React-state-bound `style` prop. Binding it to state
 * would mean every unrelated re-render reapplies the old value and
 * fights (visibly snaps back) the browser's own native `resize` handle,
 * since that handle mutates layout outside React's render cycle.
 *
 * `enabled = false` makes this a full no-op — it won't read *or* write
 * `localStorage` at all. Needed because only the map is resizable now;
 * a box that used to be resizable during earlier iteration may still
 * have a stale saved height sitting in a user's browser, and it should
 * never apply once that box is no longer resizable.
 *
 * With no saved height yet, `heightFloorPx` (when given) isn't used as
 * a fixed default — it's the *minimum* for a height computed from the
 * actual viewport at mount (`window.innerHeight` minus wherever this
 * box actually starts on the page), so it fills down to the bottom of
 * whatever screen it's on instead of a guessed pixel number that may
 * leave a gap or force scrolling depending on screen size.
 *
 * Deliberately not paired with `flex-grow` to achieve the same "fill
 * remaining space" outcome — flex-grow fights native `resize` on the
 * same element (it keeps re-expanding the item to fill the container
 * on every layout pass, overriding whatever height was just dragged
 * to), which is exactly what made the map's resize handle appear to
 * do nothing.
 */
export function useResizableHeight(
  id: string,
  saveSignal: number,
  cancelSignal: number,
  isEditing: boolean,
  heightFloorPx: number | undefined,
  enabled: boolean,
): React.RefObject<HTMLDivElement | null> {
  const elRef = useRef<HTMLDivElement | null>(null);
  const isFirstSaveRef = useRef(true);
  const isFirstCancelRef = useRef(true);
  const snapshotRef = useRef<string>("");

  useEffect(() => {
    if (!enabled) return;
    const el = elRef.current;
    if (!el) return;
    const stored = window.localStorage.getItem(STORAGE_PREFIX + id);
    const parsed = stored ? Number(stored) : NaN;
    if (!Number.isNaN(parsed) && parsed > 0) {
      el.style.height = `${parsed}px`;
    } else if (heightFloorPx != null) {
      const top = el.getBoundingClientRect().top;
      const fitToViewport = window.innerHeight - top - 24;
      el.style.height = `${Math.max(heightFloorPx, fitToViewport)}px`;
    } else {
      el.style.removeProperty("height");
    }
  }, [id, heightFloorPx, enabled]);

  // Snapshot the current height right when Customize mode is entered,
  // so Cancel has something to revert to.
  useEffect(() => {
    if (!enabled || !isEditing) return;
    const el = elRef.current;
    if (el) snapshotRef.current = el.style.height;
  }, [isEditing, enabled]);

  useEffect(() => {
    if (!enabled) return;
    if (isFirstSaveRef.current) {
      isFirstSaveRef.current = false;
      return;
    }
    const el = elRef.current;
    if (!el) return;
    const current = Math.round(el.getBoundingClientRect().height);
    window.localStorage.setItem(STORAGE_PREFIX + id, String(current));
  }, [saveSignal, id, enabled]);

  useEffect(() => {
    if (!enabled) return;
    if (isFirstCancelRef.current) {
      isFirstCancelRef.current = false;
      return;
    }
    const el = elRef.current;
    if (el && snapshotRef.current) {
      el.style.height = snapshotRef.current;
    }
  }, [cancelSignal, enabled]);

  return elRef;
}
