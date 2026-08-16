import type { Feature, FeatureCollection, Geometry } from "geojson";

export interface AdminBoundaryProperties {
  shapeName: string;
  shapeISO: string;
  shapeID: string;
  shapeGroup: string;
  shapeType: "ADM1" | "ADM2";
}

export type AdminBoundaryFeature = Feature<Geometry, AdminBoundaryProperties>;

/**
 * Pakistan district (ADM2) + province (ADM1) boundaries — geoBoundaries.org,
 * public domain, 2019 vintage. ~1MB combined, so this is fetched lazily
 * (only once the boundary search UI is actually used) rather than bundled
 * into the JS build.
 */
let cache: Promise<AdminBoundaryFeature[]> | null = null;

export function loadAdminBoundaries(): Promise<AdminBoundaryFeature[]> {
  if (!cache) {
    cache = Promise.all([
      fetch("/data/pakistan-adm1.geojson").then((r) => r.json() as Promise<FeatureCollection>),
      fetch("/data/pakistan-adm2.geojson").then((r) => r.json() as Promise<FeatureCollection>),
    ]).then(([adm1, adm2]) => [
      ...(adm1.features as AdminBoundaryFeature[]),
      ...(adm2.features as AdminBoundaryFeature[]),
    ]);
  }
  return cache;
}
