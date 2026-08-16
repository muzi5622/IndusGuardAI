"use client";

import { useEffect, useRef } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet-draw";
import type { Feature } from "geojson";

// Weight/opacity bumped up from the original 2/0.12 — OpenTopoMap's earthy
// palette (lots of tan/green/brown) was swallowing a thin amber outline.
// A dark drop-shadow halo (globals.css, .leaflet-interactive) does the
// rest of the contrast work regardless of what's underneath.
const SHAPE_STYLE = {
  color: "#ffb020",
  weight: 4,
  fillColor: "#ffb020",
  fillOpacity: 0.22,
};

/**
 * react-leaflet-draw (the old official wrapper) never updated past
 * react-leaflet v2 and doesn't work with v5, so leaflet-draw is wired in
 * directly here via useMap() instead of a wrapper component.
 */
export function DrawControl({
  onChange,
  activeSource,
}: {
  onChange: (feature: Feature | null) => void;
  activeSource: "drawn" | "boundary" | "saved" | null;
}) {
  const map = useMap();
  const featureGroupRef = useRef<L.FeatureGroup>(new L.FeatureGroup());

  // A boundary or saved area was picked instead — clear any hand-drawn
  // shape so selection modes never show stale overlap.
  useEffect(() => {
    if (activeSource && activeSource !== "drawn") {
      featureGroupRef.current.clearLayers();
    }
  }, [activeSource]);

  useEffect(() => {
    const featureGroup = featureGroupRef.current;
    map.addLayer(featureGroup);

    const drawControl = new L.Control.Draw({
      position: "topright",
      draw: {
        rectangle: { shapeOptions: SHAPE_STYLE },
        polygon: {
          shapeOptions: SHAPE_STYLE,
          allowIntersection: false,
          showArea: true,
        },
        circle: false,
        circlemarker: false,
        marker: false,
        polyline: false,
      },
      edit: {
        featureGroup,
        remove: true,
      },
    });
    map.addControl(drawControl);

    const emitFromGroup = () => {
      const layers = featureGroup.getLayers();
      if (layers.length === 0) {
        onChange(null);
        return;
      }
      const layer = layers[0] as L.Rectangle | L.Polygon;
      onChange(layer.toGeoJSON() as Feature);
    };

    const focusOnGroup = () => {
      if (featureGroup.getLayers().length === 0) return;
      map.flyToBounds(featureGroup.getBounds(), { padding: [56, 56], maxZoom: 14, duration: 0.9 });
    };

    const handleCreated = (e: L.LeafletEvent) => {
      const created = e as L.DrawEvents.Created;
      featureGroup.clearLayers();
      featureGroup.addLayer(created.layer);
      emitFromGroup();
      focusOnGroup();
    };

    const handleEdited = () => {
      emitFromGroup();
      focusOnGroup();
    };

    map.on(L.Draw.Event.CREATED, handleCreated);
    map.on(L.Draw.Event.EDITED, handleEdited);
    map.on(L.Draw.Event.DELETED, emitFromGroup);

    return () => {
      map.removeControl(drawControl);
      map.removeLayer(featureGroup);
      map.off(L.Draw.Event.CREATED, handleCreated);
      map.off(L.Draw.Event.EDITED, handleEdited);
      map.off(L.Draw.Event.DELETED, emitFromGroup);
    };
  }, [map, onChange]);

  return null;
}
