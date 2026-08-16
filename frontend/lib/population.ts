export interface DistrictPopulation {
  name: string;
  population: number;
  areaKm2: number;
  densityPerKm2: number | null;
}

export type PopulationByShapeId = Record<string, DistrictPopulation>;

let cache: Promise<PopulationByShapeId> | null = null;

/**
 * District population (2017 census, HDX "Pakistan - Subnational
 * Population Statistics") joined offline to the geoBoundaries ADM2
 * shapes by district name (see the data-prep note in docs/03-map).
 * Gilgit-Baltistan's individual districts and Azad Kashmir aren't
 * broken out below province level in that source, so they're absent
 * here rather than guessed at.
 */
export function loadPopulationData(): Promise<PopulationByShapeId> {
  if (!cache) {
    cache = fetch("/data/pakistan-population.json").then((r) => r.json());
  }
  return cache;
}

const DENSITY_BUCKETS: Array<{ max: number; color: string; label: string }> = [
  { max: 50, color: "#e4defa", label: "< 50" },
  { max: 150, color: "#c3b3f0", label: "50–150" },
  { max: 400, color: "#9b7fe0", label: "150–400" },
  { max: 1000, color: "#6f4fc9", label: "400–1,000" },
  { max: Infinity, color: "#3d1e8f", label: "1,000+" },
];

export const NO_DATA_COLOR = "#4a5254";

export function densityColor(densityPerKm2: number | null): string {
  if (densityPerKm2 == null) return NO_DATA_COLOR;
  const bucket = DENSITY_BUCKETS.find((b) => densityPerKm2 <= b.max);
  return bucket?.color ?? DENSITY_BUCKETS[DENSITY_BUCKETS.length - 1].color;
}

export function densityLegend() {
  return DENSITY_BUCKETS.map((b) => ({ color: b.color, label: b.label }));
}
