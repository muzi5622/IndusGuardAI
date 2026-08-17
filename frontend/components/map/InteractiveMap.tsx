"use client";

import { MapContainer, TileLayer } from "react-leaflet";
import type { LatLngBoundsExpression } from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-draw/dist/leaflet.draw.css";
import type { Feature } from "geojson";
import { DrawControl } from "./DrawControl";
import { BoundaryLayer } from "./BoundaryLayer";
import { PopulationLayer } from "./PopulationLayer";
import { RoadsLayer, type RoadsStatus } from "./RoadsLayer";
import { RegionBoundsGuard } from "./RegionBoundsGuard";

// Mingora, Swat — matches the demo incident location.
const SWAT_CENTER: [number, number] = [34.7717, 72.3604];
const DEFAULT_ZOOM = 11;

// Pakistan, including Azad Kashmir/Gilgit-Baltistan in the north and the
// broader Kashmir region to the northeast — scoped to this region since
// the MVP's demo incident (and the hackathon's stated focus) is Pakistan.
// Not a statement on any territorial claim, purely a pan/zoom limit.
const REGION_BOUNDS: LatLngBoundsExpression = [
  [23.0, 60.5],
  [37.5, 78.5],
];

export function InteractiveMap({
  activeSource,
  onDrawChange,
  highlightFeature,
  highlightKey,
  showPopulation,
  selectedShapeId,
  showRoads,
  roadsRefreshToken,
  onRoadsStatusChange,
}: {
  activeSource: "drawn" | "boundary" | "saved" | null;
  onDrawChange: (feature: Feature | null) => void;
  highlightFeature: Feature | null;
  highlightKey: string | null;
  showPopulation: boolean;
  selectedShapeId: string | null;
  showRoads: boolean;
  roadsRefreshToken: number;
  onRoadsStatusChange: (status: RoadsStatus, counts: { roads: number; bridges: number }) => void;
}) {
  return (
    <MapContainer
      center={SWAT_CENTER}
      zoom={DEFAULT_ZOOM}
      minZoom={5}
      maxBounds={REGION_BOUNDS}
      maxBoundsViscosity={1.0}
      className="h-full w-full"
      zoomControl={true}
      attributionControl={true}
    >
      <TileLayer
        url="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
        subdomains={["a", "b", "c"]}
        attribution='Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, SRTM | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (CC-BY-SA)'
        maxZoom={17}
      />
      <RegionBoundsGuard bounds={REGION_BOUNDS} />
      {showPopulation && <PopulationLayer selectedShapeId={selectedShapeId} />}
      {showRoads && <RoadsLayer refreshToken={roadsRefreshToken} onStatusChange={onRoadsStatusChange} />}
      <DrawControl onChange={onDrawChange} activeSource={activeSource} />
      {highlightFeature && <BoundaryLayer key={highlightKey ?? "highlight"} feature={highlightFeature} />}
    </MapContainer>
  );
}
