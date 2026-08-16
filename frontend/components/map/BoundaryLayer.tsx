"use client";

import { useEffect, useRef } from "react";
import { GeoJSON, useMap } from "react-leaflet";
import type LeafletType from "leaflet";
import type { Feature } from "geojson";

// Weight/opacity bumped up — same reasoning as DrawControl's SHAPE_STYLE.
const BOUNDARY_STYLE = {
  color: "#3ec6ff",
  weight: 4,
  fillColor: "#3ec6ff",
  fillOpacity: 0.18,
  dashArray: "8 5",
};

// Renders whichever non-hand-drawn selection is active — a searched
// admin boundary, or a re-selected saved area — with the same "reference
// shape" styling, distinct from the live amber draw-tool style.
export function BoundaryLayer({ feature }: { feature: Feature }) {
  const map = useMap();
  const layerRef = useRef<LeafletType.GeoJSON>(null);

  useEffect(() => {
    const bounds = layerRef.current?.getBounds();
    if (bounds?.isValid()) {
      map.flyToBounds(bounds, { padding: [56, 56], maxZoom: 12, duration: 0.9 });
    }
  }, [feature, map]);

  return <GeoJSON ref={layerRef} data={feature} style={() => BOUNDARY_STYLE} />;
}
