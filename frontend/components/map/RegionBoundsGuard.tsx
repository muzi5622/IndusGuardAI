"use client";

import { useEffect } from "react";
import { useMap } from "react-leaflet";
import type { LatLngBoundsExpression } from "leaflet";

/**
 * Resizable dashboard panels mean the map's container can grow well
 * past its original size. Leaflet's `maxBounds` alone isn't enough to
 * guarantee the viewport never shows area outside it — at a large
 * enough container size, a fixed `minZoom` can reveal more geography
 * than the bounds cover. This recomputes the minimum zoom whenever the
 * container resizes (for any reason — panel drag, window resize) so the
 * map can never be zoomed out past "the region exactly fills the view."
 */
export function RegionBoundsGuard({ bounds }: { bounds: LatLngBoundsExpression }) {
  const map = useMap();

  useEffect(() => {
    const applyMinZoom = () => {
      const container = map.getContainer();
      // A zero-sized container (e.g. hidden via `display: none`, or not
      // yet laid out) makes `getBoundsZoom` return Infinity/NaN, which
      // Leaflet then rejects as an "Invalid LatLng object" once that
      // propagates into a center-point calculation. Defensive guard —
      // the real fix for the mobile case is DesktopGate not mounting
      // the map at all there, but this is a cheap backstop against the
      // same failure mode showing up in any other zero-size scenario.
      if (container.clientWidth === 0 || container.clientHeight === 0) return;

      map.invalidateSize();
      // `inside: true` = the minimum zoom at which the current viewport
      // still fits entirely inside `bounds` — zooming out past this
      // would let the viewport extend beyond the region.
      const minZoom = map.getBoundsZoom(bounds, true);
      if (!Number.isFinite(minZoom)) return;
      map.setMinZoom(minZoom);
      if (map.getZoom() < minZoom) {
        map.setZoom(minZoom);
      }
    };

    applyMinZoom();

    const container = map.getContainer();
    const observer = new ResizeObserver(applyMinZoom);
    observer.observe(container);
    return () => observer.disconnect();
  }, [map, bounds]);

  return null;
}
