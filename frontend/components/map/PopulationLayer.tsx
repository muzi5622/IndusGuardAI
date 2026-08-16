"use client";

import { useEffect, useRef, useState } from "react";
import { GeoJSON } from "react-leaflet";
import type { GeoJSON as LeafletGeoJSON, Layer, Path, StyleFunction } from "leaflet";
import type { FeatureCollection } from "geojson";
import { densityColor, loadPopulationData, type PopulationByShapeId } from "@/lib/population";

let boundariesCache: Promise<FeatureCollection> | null = null;
function loadAllDistrictShapes(): Promise<FeatureCollection> {
  if (!boundariesCache) {
    boundariesCache = fetch("/data/pakistan-adm2.geojson").then((r) => r.json());
  }
  return boundariesCache;
}

const SELECTED_OUTLINE = { color: "#ff3b3b", weight: 3 };
const DEFAULT_OUTLINE = { color: "rgba(0,0,0,0.25)", weight: 0.5 };

export function PopulationLayer({ selectedShapeId }: { selectedShapeId: string | null }) {
  const [shapes, setShapes] = useState<FeatureCollection | null>(null);
  const [population, setPopulation] = useState<PopulationByShapeId | null>(null);
  const layerRef = useRef<LeafletGeoJSON>(null);
  const previousSelectedRef = useRef<string | null>(null);

  useEffect(() => {
    Promise.all([loadAllDistrictShapes(), loadPopulationData()]).then(([s, p]) => {
      setShapes(s);
      setPopulation(p);
    });
  }, []);

  // Selection changed while this layer is already mounted — restyle just
  // the two affected district outlines imperatively instead of
  // re-rendering all 126 (avoids a visible flicker across the layer).
  useEffect(() => {
    const geoLayer = layerRef.current;
    if (!geoLayer) return;

    const previous = previousSelectedRef.current;
    geoLayer.eachLayer((layer) => {
      const pathLayer = layer as Path & { feature?: GeoJSON.Feature };
      const shapeId = pathLayer.feature?.properties?.shapeID;
      if (shapeId === previous && shapeId !== selectedShapeId) {
        geoLayer.resetStyle(pathLayer);
      }
      if (shapeId === selectedShapeId) {
        pathLayer.setStyle(SELECTED_OUTLINE);
        pathLayer.bringToFront();
      }
    });
    previousSelectedRef.current = selectedShapeId;
  }, [selectedShapeId]);

  if (!shapes || !population) return null;

  const style: StyleFunction = (feature) => {
    const shapeId = feature?.properties?.shapeID;
    const density = shapeId ? (population[shapeId]?.densityPerKm2 ?? null) : null;
    const outline = shapeId === selectedShapeId ? SELECTED_OUTLINE : DEFAULT_OUTLINE;
    return {
      ...outline,
      fillColor: densityColor(density),
      fillOpacity: 0.55,
    };
  };

  const onEachFeature = (feature: GeoJSON.Feature, layer: Layer) => {
    const shapeId = feature.properties?.shapeID;
    const entry = shapeId ? population[shapeId] : undefined;
    const name = feature.properties?.shapeName ?? "Unknown";
    const body = entry
      ? `${entry.population.toLocaleString()} people · ${entry.densityPerKm2?.toLocaleString() ?? "—"}/km²`
      : "No population data for this district";
    layer.bindTooltip(`<strong>${name}</strong><br/>${body}`, { sticky: true });
  };

  return <GeoJSON ref={layerRef} data={shapes} style={style} onEachFeature={onEachFeature} />;
}
