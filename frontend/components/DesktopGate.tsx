"use client";

import { useEffect, useState, type ReactNode } from "react";
import { MonitorSmartphone, Radar } from "lucide-react";

const BREAKPOINT_QUERY = "(min-width: 1024px)"; // matches Tailwind's `lg`

/**
 * A CSS-only `hidden lg:flex` toggle was tried first and was wrong:
 * `display: none` hides an element visually, but React still mounts
 * everything underneath it — including the Leaflet map — into a
 * container with zero width/height. Leaflet's internal math (fitting
 * zoom to bounds, computing a center point) produces NaN/Infinity on a
 * zero-sized container, which surfaces as "Invalid LatLng object" the
 * moment it tries to render on a small screen.
 *
 * This instead only mounts `children` at all once confirmed desktop-
 * width client-side — the dashboard (and the map inside it) never
 * initializes on a small screen in the first place. `isDesktop` starts
 * `null` (unknown) so neither the server render nor the pre-hydration
 * client render guesses and mismatches; nothing renders until the
 * effect resolves it, right after mount.
 */
export function DesktopGate({ children }: { children: ReactNode }) {
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  useEffect(() => {
    const mql = window.matchMedia(BREAKPOINT_QUERY);
    const update = () => setIsDesktop(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  if (isDesktop === null) {
    return null;
  }

  if (!isDesktop) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
        <Radar className="h-9 w-9 text-amber" strokeWidth={1.5} />
        <h1 className="font-display text-xl font-extrabold uppercase leading-none tracking-wide text-text-primary">
          IndusGuard <span className="text-amber">AI</span>
        </h1>
        <div className="flex items-center gap-2 text-text-tertiary">
          <MonitorSmartphone className="h-4 w-4" strokeWidth={1.75} />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Desktop required</span>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-text-secondary">
          This dashboard is built for larger screens — maps, live data panels, and
          drag-to-customize layout need the room. Please open IndusGuard AI on a desktop or
          laptop for the full experience.
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
