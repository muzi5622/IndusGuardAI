import type { Feature, Position } from "geojson";

/**
 * Cheap centroid — average of every ring coordinate. Not a true
 * area-weighted centroid, but plenty accurate for "which point do we
 * fetch weather for," and avoids pulling in a geometry library (turf)
 * for one calculation.
 */
export function featureCentroid(feature: Feature): [lat: number, lon: number] {
  const points: Position[] = [];

  const collect = (value: unknown): void => {
    if (!Array.isArray(value)) return;
    if (typeof value[0] === "number") {
      points.push(value as Position);
      return;
    }
    (value as unknown[]).forEach(collect);
  };

  if (feature.geometry.type !== "GeometryCollection") {
    collect(feature.geometry.coordinates);
  }

  if (points.length === 0) return [34.7717, 72.3604]; // Swat fallback

  const lon = points.reduce((sum, p) => sum + p[0], 0) / points.length;
  const lat = points.reduce((sum, p) => sum + p[1], 0) / points.length;
  return [lat, lon];
}
