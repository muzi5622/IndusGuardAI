# Interactive Map + Area Selection

## Start Here

Leaflet + OpenTopoMap map replacing the dashboard's map placeholder. Three ways to select an area — hand-drawn rectangle/polygon, search-and-pick a real Pakistani district/province boundary, or re-select a previously **saved** custom area — all converge on one shared selection state (`lib/area-context.tsx`) used across the whole dashboard, not just the map. No backend risk call yet — that's Components 05–06.

Main entry points:

```text
frontend/lib/area-context.tsx
frontend/lib/last-selection.ts
frontend/lib/saved-areas.ts
frontend/components/dashboard/MapPanel.tsx
frontend/components/dashboard/AreaSwitcher.tsx
frontend/components/map/InteractiveMap.tsx
frontend/components/map/DrawControl.tsx
frontend/components/map/BoundarySearch.tsx
frontend/components/map/BoundaryLayer.tsx
frontend/lib/boundaries.ts
frontend/components/map/PopulationLayer.tsx      (toggleable data layer, see below)
frontend/components/map/RoadsLayer.tsx            (toggleable data layer, see below)
```

## Map Data Layers (Population, Roads & Bridges)

Two toggleable overlay layers, controlled from `MapLayersControl` (bottom-left of the map). Both are off by default — they're informational context, not part of the selection mechanism, and shouldn't visually compete with the selection highlight.

**Population density** — a static choropleth. `frontend/public/data/pakistan-population.json` was built offline (not at runtime) by joining HDX's "Pakistan - Subnational Population Statistics" (2017 census, district-level) to the same geoBoundaries ADM2 shapes already bundled for boundary search, matched by district name with a hand-built alias table for ~14 spelling/naming variants between the two sources (e.g. "Qilla Abdullah" vs "Killa Abdullah", "Nawabshah" vs its official renamed "Shaheed Benazirabad"). District area (for density) is a shoelace-formula estimate with an equirectangular degree→km conversion — good enough for a demo choropleth, not survey-grade. 115 of 126 districts matched; the remaining 11 (Gilgit-Baltistan's individual districts, Azad Kashmir) aren't broken out below province level in this population source, so they render as "No data" (neutral grey) rather than a guessed number. `lib/population.ts` owns the density→color bucketing and legend.

Whichever district is currently selected (search result, or the default Swat) outlines in **red** within this layer — `PopulationLayer` takes `selectedShapeId` (from `MapPanel`, only set when `selection.source === "boundary"`) and imperatively restyles just the affected two outlines via `L.GeoJSON.eachLayer()`/`resetStyle()` when the selection changes, rather than re-rendering all 126 district layers. Hand-drawn or saved custom shapes don't align to a district boundary, so there's nothing to redden for those — the highlight only applies to actual searched/default district selections.

**Roads & bridges** — live, not bundled. `RoadsLayer` queries the public Overpass API (OpenStreetMap) for major roads (motorway/trunk/primary/secondary) and anything tagged `bridge=yes` within the *current map view's bounds*, on toggle-on or when the user clicks "Refresh view" (no auto-refetch on pan/zoom, to avoid hammering a shared public API). Guards against overly large queries — if the current view exceeds ~0.3 deg² (roughly a large district), it asks the user to zoom in instead of firing a slow/huge request. Bridges render as distinct markers; roads are colored/weighted by class.

**What "flood-prone" means right now — and what it doesn't yet:** this only shows the real road/bridge network from OSM. It does **not** yet flag which specific roads or bridges are actually flood-prone (e.g. by proximity to rivers) — that needs the same river dataset the flood model will use for `river_distance_km` (see the model brief), and doing that properly means checking each bridge against nearby waterway geometry, which the current heuristic-free version doesn't do. Noted in Future Improvements below rather than left implicit.

## Overview

A Leaflet map (OpenTopoMap tiles — OSM data, terrain/rivers/contours, no API key) centered on Swat, Pakistan, bounded to Pakistan + Kashmir (can't pan/zoom to the rest of the world). Three mutually-exclusive selection sources, all sharing one `Selection` type (`lib/area-context.tsx`):

1. **`drawn`** — rectangle or polygon drawing tools (top-right toolbar).
2. **`boundary`** — type a district or province name (top-left search box) to jump to its real administrative boundary.
3. **`saved`** — a custom drawn area the user named and saved; persisted in `localStorage`, selectable again from the header's area switcher, deletable.

Picking any one clears the map's visual layer for the others. The current selection isn't local to the map panel anymore — it's read by the header (area switcher) and the weather panel (fetches for the selection's centroid) too. An "Analyze Selected Area" button confirms the captured GeoJSON — it does not call a backend endpoint.

## Purpose

Fulfills MVP_SPEC §8–9: the area a user draws becomes the input for flood-risk analysis later. This component only owns capturing that geometry correctly as GeoJSON; feature extraction and the ML model are separate, later components.

## User Flow

```text
User opens dashboard
        ↓
Leaflet map loads (client-only, dynamically imported)
        ↓
User EITHER draws a rectangle/polygon OR searches a district/province name
        ↓                                        ↓
leaflet-draw fires CREATED → toGeoJSON()   BoundarySearch → matched feature
        ↓                                        ↓
        MapPanel stores it as `selection` (source: "drawn" | "boundary")
                          ↓
        Map flies/zooms to fit the selected shape's bounds
                          ↓
"Analyze Selected Area" enables → click reveals the captured GeoJSON
        (no backend call yet — Components 05–06 aren't built)
```

Picking one selection mode clears the other's visual layer (`DrawControl` clears its drawn shape when a boundary is picked; `BoundaryLayer` just unmounts when a new hand-drawn shape wins).

## Architecture

- `lib/area-context.tsx` — `AreaProvider` + `useArea()`. Owns the single shared `selection` state (`{ source: "drawn" | "boundary" | "saved", label, feature }` — plus `savedId` when `source === "saved"`), the loaded `savedAreas` list, and `saveCurrentAsArea` / `removeSavedArea` / `selectSavedArea`. Wraps the whole dashboard in `app/page.tsx` — this is what lets the map, header, and weather panel all react to the same selection without prop-drilling. On mount, restores the last boundary/saved selection (see `lib/last-selection.ts`) or, on a genuinely first-ever visit, defaults to selecting Swat district so the header's fallback label and the map agree from the start — previously the header said "Swat, Pakistan" while the map showed nothing selected at all, since that label was just static text with no real selection behind it.
- `lib/last-selection.ts` — `localStorage` persistence for "what was last open" (key `indusguard.lastSelection`), separate from the saved-areas list. Deliberately only persists `boundary`/`saved` selections — an in-progress hand-drawn shape stays session-only unless the user explicitly saves it (that's what "Save Area" is for).
- `lib/saved-areas.ts` — `localStorage` persistence for the saved-areas list (key `indusguard.savedAreas`). Plain read/write helpers, no framework.
- `components/dashboard/MapPanel.tsx` — client component; reads/writes `selection` via `useArea()`; dynamically imports the map (`ssr: false`, Leaflet touches `window`); renders panel chrome, the boundary search overlay, risk legend, Save/Analyze buttons, name-and-save form, GeoJSON preview.
- `components/dashboard/AreaSwitcher.tsx` — the header's interactive area display. Shows the current selection's label (or a fallback), and a dropdown listing saved areas (click to re-select, trash icon to delete).
- `components/map/InteractiveMap.tsx` — `MapContainer` + OpenTopoMap `TileLayer`, centered on Mingora, Swat (34.7717, 72.3604), bounded to Pakistan + Kashmir (`maxBounds`, `minZoom={5}`).
- `components/map/DrawControl.tsx` — wires `leaflet-draw` into `react-leaflet` v5 directly via `useMap()`. **Why not `react-leaflet-draw`:** that wrapper package stalled at react-leaflet v2 and doesn't support v5, so the plugin is integrated manually (create `L.Control.Draw` + a `FeatureGroup`, listen for `L.Draw.Event.CREATED/EDITED/DELETED`, clean up on unmount). Also flies the map to fit whatever was drawn, and clears itself whenever `activeSource !== "drawn"`.
- `components/map/BoundarySearch.tsx` — search-as-you-type input (top-left overlay). Lazily fetches the boundary dataset on first focus (not on page load), filters by substring match, prefix matches sort first.
- `components/map/BoundaryLayer.tsx` — renders whichever non-drawn selection is active (a searched boundary, or a re-selected saved area) as a distinct cyan/dashed layer, and flies the map to fit it. Generic over any `Feature`, not boundary-specific despite the name.
- `lib/boundaries.ts` — types + a module-level cached loader (`loadAdminBoundaries()`) that fetches both datasets once and merges them.
- `lib/geo.ts` — `featureCentroid()`, used by the weather panel (see `docs/07-weather`) to know which coordinate to fetch weather for.
- `app/globals.css` — theme overrides for Leaflet's controls/toolbar/attribution/popups. The draw toolbar icons are custom CSS `mask-image` SVGs (rectangle/polygon/edit/trash), not leaflet-draw's own sprite — see the comment above `.leaflet-draw-toolbar a` for why (its sprite is fine, but this project's earlier `filter: invert()` attempt inverted the dark button background along with it, washing icons out to blank boxes).

## Files

```text
frontend/components/dashboard/MapPanel.tsx
frontend/components/map/InteractiveMap.tsx
frontend/components/map/DrawControl.tsx
frontend/components/map/BoundarySearch.tsx
frontend/components/map/BoundaryLayer.tsx
frontend/lib/boundaries.ts
frontend/lib/last-selection.ts
frontend/lib/population.ts
frontend/public/data/pakistan-adm1.geojson     (7 provinces)
frontend/public/data/pakistan-adm2.geojson     (126 districts)
frontend/public/data/pakistan-population.json  (district population/density)
frontend/components/map/PopulationLayer.tsx
frontend/components/map/RoadsLayer.tsx
frontend/components/map/MapLayersControl.tsx
frontend/app/globals.css                       (Leaflet theme overrides)
```

## Dependencies

`leaflet`, `react-leaflet` (v5, React 19-compatible), `leaflet-draw` — all named/implied by MVP_SPEC §32. Dev-only: `@types/leaflet`, `@types/leaflet-draw`. No new dependency for population/roads — population is a bundled static file, roads/bridges are fetched directly from Overpass with plain `fetch`.

## API Endpoints

None. Fully client-side. Boundary and population data are served as static files from `frontend/public/data/`. Roads/bridges are fetched live from the public Overpass API (`overpass-api.de`) — the only external network call this component makes.

## Data Structures

- `Feature` (from the `geojson` package) — a standard GeoJSON `Feature<Polygon>` for hand-drawn rectangle/polygon (Leaflet's `Rectangle` is a `Polygon` under the hood).
- `AdminBoundaryFeature` (`lib/boundaries.ts`) — a `Feature` with `{ shapeName, shapeISO, shapeID, shapeGroup, shapeType: "ADM1" | "ADM2" }` properties, matching geoBoundaries' schema.
- `DistrictPopulation` (`lib/population.ts`) — `{ name, population, areaKm2, densityPerKm2 }`, keyed by `shapeID` in `pakistan-population.json`.

## Environment Variables

None. OpenTopoMap tiles, Overpass, and the bundled boundary/population data are all free and keyless.

## Current Implementation

- Rectangle and polygon drawing both work; circle/marker/polyline/circlemarker tools are disabled per spec §8 ("at minimum: rectangle, polygon").
- District/province search works for all 126 districts + 7 provinces of Pakistan (including Azad Kashmir, Gilgit-Baltistan).
- Custom drawn areas can be named, saved (persisted in `localStorage`), re-selected from the header's area switcher, and deleted.
- The last-opened boundary/saved selection persists across page reloads; a genuinely first-ever visit defaults to Swat district, actually selected (not just a label) so the header and map agree immediately.
- Only one selection active at a time, across all three sources; picking any one replaces whatever was selected before.
- Map flies/zooms to fit the selection automatically, for all three sources.
- Edit and delete (trash) controls are enabled on drawn shapes.
- The header's area label and the weather panel both track the shared selection — pick a district or a saved area and the weather panel refetches for its centroid.
- Selection shapes (drawn or highlighted) render with a thicker outline (4px), higher fill opacity, and a dark drop-shadow halo (`.leaflet-interactive` in `globals.css`) so they stay visible against OpenTopoMap's busy terrain colors regardless of what's underneath — color contrast alone wasn't reliable there.
- Population density choropleth and a live roads/bridges layer, both toggleable (off by default), bottom-left control.
- `npm run build` and `npm run lint` pass clean.

## Known Limitations

- "Analyze Selected Area" only reveals the captured GeoJSON locally; it does not call any backend endpoint (Components 05–06 don't exist yet) — so selecting a district does **not** yet pull real risk/population/damage data for that area, only its boundary shape and live weather.
- Boundary dataset is 2019-vintage (geoBoundaries build date Dec 2023) — district borders may have since changed administratively in a few cases.
- No geocoding/free-text address search — only exact district/province name matching.
- Saved areas live in the browser's `localStorage` — they're per-browser, not synced across devices, and vanish if the user clears site data. No backend persistence yet (matches spec §42: JSON/SQLite only, keep it resettable — this is arguably even simpler than that).
- Population data is 2017 census, and 11 of 126 districts (Gilgit-Baltistan's, Azad Kashmir) show "No data" rather than a number — see Map Data Layers above.
- Roads/bridges depend on the public Overpass API being up and not rate-limiting us — there's a "too large, zoom in" guard and a clean error state, but no local fallback dataset the way boundaries/population have. Under real conference-wifi/demo-day load, this is the one live-network dependency in this component that could visibly fail.
- Roads/bridges aren't flagged by actual flood exposure yet — see "What 'flood-prone' means right now" above and Future Improvements below.

## Testing

```bash
./dev.sh
# visit http://<host>:3000
# — draw a rectangle or polygon, OR type "Swat" in the top-left search box
#   and pick it from the results
# — map should fly/zoom to fit the selection; weather panel should refetch
# — draw a custom shape, click "Save Area", name it — it should now appear
#   in the header's area dropdown; re-select it, then delete it
# — click "Analyze Selected Area" and confirm the GeoJSON preview appears
# — search a different district, reload the page — it should still be
#   selected (persisted); clear localStorage and reload — should default
#   to Swat, actually highlighted on the map, not just named in the header
# — toggle "Population" — districts should tint by density, with a legend;
#   toggle "Roads & Bridges" — roads + bridge markers should load for the
#   current view (try zooming out very far — should ask you to zoom in
#   instead of hanging on a huge query)
```

## Future Improvements

**Near-term, builds directly on what exists:**
- Wire "Analyze Selected Area" to a real `POST /api/risk/analyze-area` once Components 05–06 exist — this is what makes a district search actually pull area-specific risk/weather/population data instead of just its shape.
- Flag roads/bridges actually near rivers as flood-exposed, using the same river dataset Components 05–06 need for `river_distance_km` — check each bridge/road segment against nearby waterway geometry from that same source rather than fetching rivers separately.
- Village, hospital, and shelter map layers (spec §16) — same pattern as `PopulationLayer`/`RoadsLayer`: either a bundled dataset (if a source like the population one exists) or a live Overpass query, whichever fits the data.

**Danger/risk markers** — planned, not started. Once Components 05–06 exist and can score a location, plot markers at known high-risk points (villages, critical infrastructure) sized/colored by risk level; clicking one shows that location's risk breakdown, same explanation format as the hero risk card. This is the natural map-side counterpart to rescue prioritization (Component 10) — the priority panel's ranked list and map markers should read from the same data once both exist. Doesn't need any new external feed — it's a rendering layer on top of data the risk model + prioritization components will already produce.

**Live news feed integration** — planned, meaningfully larger scope, needs new external services:
- *A news source.* Two realistic options: **GDELT** (the GDELT Project's event/news database — free, keyless, global coverage, queryable for flood-related events mentioning Pakistan) or **NewsAPI.org** (free tier, needs a signup + API key, more mainstream-outlet coverage). GDELT is the keyless option if avoiding another signup matters.
- *Turning raw news text into a map marker.* A headline like "4 dead near Kalam due to flood" needs: (1) the place name extracted ("Kalam"), (2) geocoded to coordinates, (3) classified by incident type (casualty / bridge damage / road closure) so the right icon renders. Step 1–3 is a natural fit for the same LLM service Components 12–13 (AI Report/Assistant) already need (Azure OpenAI, per spec §40/§41 — `AZURE_OPENAI_*` env vars already scaffolded, just not wired up yet) — one structured-extraction prompt per article, rather than building custom NLP.
- *Geocoding place names to coordinates.* **Nominatim** (OpenStreetMap's geocoder) — free, keyless, and this project already leans on OSM data everywhere else (tiles, roads, boundaries), so it's a consistent choice. Usage policy caps request rate for the public instance, which is fine for occasional news-driven lookups, not for bulk geocoding.
- *Rendering.* A marker layer (same pattern as `BoundaryLayer`/bridge markers) plus a side panel listing the underlying articles — click a map icon → see the article excerpt/description; click a list item → map flies to it. Damage-specific incidents (e.g. "bridge damaged on the Indus") would reuse the roads/bridges layer's visual language — a damage icon at that bridge's location, and marking the road through it as disconnected — rather than inventing a separate visual system.
- **What I'd need from you when we get here:** a decision between GDELT (keyless, less mainstream-outlet coverage) and NewsAPI (needs a free-tier signup, more familiar outlets) — and confirmation on using Azure OpenAI for the extraction step, since that's the same credential Components 12–13 will need anyway.

## Status

`FUNCTIONAL`
