"use client";

import { useEffect, useRef } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";

const MAX_QUERY_AREA_DEG2 = 0.3;

const HIGHWAY_STYLE: Record<string, { color: string; weight: number }> = {
  motorway: { color: "#ff6b6b", weight: 4 },
  trunk: { color: "#ff8a3d", weight: 3.5 },
  primary: { color: "#ffd166", weight: 3 },
  secondary: { color: "#f4f1de", weight: 2 },
};

const BRIDGE_ICON = L.divIcon({
  className: "",
  html: '<div style="width:12px;height:12px;border-radius:50%;background:#3ec6ff;border:2px solid #0a0c0d;box-shadow:0 0 4px rgba(0,0,0,0.7)"></div>',
  iconSize: [12, 12],
  iconAnchor: [6, 6],
});

interface OverpassElement {
  tags?: Record<string, string>;
  geometry?: Array<{ lat: number; lon: number }>;
}

export type RoadsStatus = "loading" | "done" | "error" | "too-large";

export function RoadsLayer({
  refreshToken,
  onStatusChange,
}: {
  refreshToken: number;
  onStatusChange: (status: RoadsStatus, counts: { roads: number; bridges: number }) => void;
}) {
  const map = useMap();
  const layerGroupRef = useRef<L.LayerGroup>(new L.LayerGroup());

  useEffect(() => {
    const layerGroup = layerGroupRef.current;
    map.addLayer(layerGroup);
    return () => {
      map.removeLayer(layerGroup);
    };
  }, [map]);

  useEffect(() => {
    const bounds = map.getBounds();
    const areaDeg2 = (bounds.getNorth() - bounds.getSouth()) * (bounds.getEast() - bounds.getWest());
    if (areaDeg2 > MAX_QUERY_AREA_DEG2) {
      onStatusChange("too-large", { roads: 0, bridges: 0 });
      return;
    }

    onStatusChange("loading", { roads: 0, bridges: 0 });
    const bbox = `${bounds.getSouth()},${bounds.getWest()},${bounds.getNorth()},${bounds.getEast()}`;
    const query = `[out:json][timeout:20];(way["highway"~"^(motorway|trunk|primary|secondary)$"](${bbox});way["bridge"="yes"](${bbox}););out geom;`;

    let cancelled = false;

    fetch("https://overpass-api.de/api/interpreter", { method: "POST", body: query })
      .then((res) => {
        if (!res.ok) throw new Error(`Overpass ${res.status}`);
        return res.json();
      })
      .then((data: { elements: OverpassElement[] }) => {
        if (cancelled) return;
        layerGroupRef.current.clearLayers();
        let roadCount = 0;
        let bridgeCount = 0;

        for (const el of data.elements) {
          if (!el.geometry || el.geometry.length === 0) continue;
          const latlngs: [number, number][] = el.geometry.map((p) => [p.lat, p.lon]);
          const highway = el.tags?.highway;
          const style = highway ? HIGHWAY_STYLE[highway] : undefined;

          if (style) {
            L.polyline(latlngs, { color: style.color, weight: style.weight, opacity: 0.85 })
              .bindTooltip(el.tags?.name || highway || "Road")
              .addTo(layerGroupRef.current);
            roadCount++;
          }

          if (el.tags?.bridge === "yes") {
            const mid = latlngs[Math.floor(latlngs.length / 2)];
            L.marker(mid, { icon: BRIDGE_ICON })
              .bindTooltip(el.tags?.name ? `Bridge: ${el.tags.name}` : "Bridge")
              .addTo(layerGroupRef.current);
            bridgeCount++;
          }
        }

        onStatusChange("done", { roads: roadCount, bridges: bridgeCount });
      })
      .catch(() => {
        if (!cancelled) onStatusChange("error", { roads: 0, bridges: 0 });
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshToken]);

  return null;
}
