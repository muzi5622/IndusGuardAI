# Application Shell + Dashboard

## Start Here

This is the app's single entry point — a command-center-style dashboard showing incident status, flood risk, key stats, weather, and rescue priorities. No map integration or backend data yet; everything renders from a typed demo fixture.

Main entry points:

```text
frontend/app/page.tsx
frontend/components/dashboard/
frontend/lib/sample-data.ts
```

## Overview

A dark, high-density "emergency operations center" layout: header with status/clock/area switcher, an asymmetric stat strip (hero flood-risk card + 4 secondary stats), a live interactive map panel, and a weather + rescue-priority sidebar.

## Purpose

This is the shell every other component plugs into. Stat cards and panels are wired to the shared `IncidentSummary` shape so swapping demo data for a real `/api/incidents` response later is a data-source change, not a UI rewrite. (The map started as a placeholder here — it's since been built out; see `docs/03-map/README.md`.)

## User Flow

```text
User loads /
        ↓
Page renders SAMPLE_INCIDENT (demo fixture) for stats/risk/priorities
        ↓
Header shows: status pill + "Demo Data" badge (from SAMPLE_INCIDENT),
              a live PKT clock (real time, not demo data),
              and the area switcher (current map selection, or a
              fallback label — independent of SAMPLE_INCIDENT)
        ↓
Stat cards + priority panel render from SAMPLE_INCIDENT
Weather panel + map panel render from the live area selection instead
```

## Architecture

- `app/page.tsx` — composes the dashboard grid (server component)
- `app/layout.tsx` — fonts (Big Shoulders / IBM Plex Sans / IBM Plex Mono via `next/font/google`), dark theme root, background atmosphere layer
- `app/globals.css` — design tokens (`@theme`), grid/noise atmosphere, keyframes (rise-in, pulse-ring, scan-sweep)
- `components/dashboard/` — `Header`, `HeroRiskCard`, `StatCard`, `MapPanel`, `WeatherPanel`, `PriorityPanel`, `LiveClock`. The ones with live/animated state (`HeroRiskCard`, `StatCard` — count-up; `LiveClock` — ticks every minute; `MapPanel`, `WeatherPanel` — live data) are client components; `Header` itself stays a server component and composes client children (`AreaSwitcher`, `LiveClock`) — same pattern as `MapPanel`/`WeatherPanel` composing into the page. `AreaSwitcher` and `RainOutlook` are documented in `docs/03-map` and `docs/07-weather` respectively, since they're owned by those components' data (selection state, weather data) even though they render inside the dashboard shell.
- `lib/types.ts` — `IncidentSummary`, `WeatherData`, `PriorityLocation`, `RiskLevel`, `PriorityLevel`
- `lib/sample-data.ts` — `SAMPLE_INCIDENT` demo fixture (Swat Flood Incident, matches MVP_SPEC §43)
- `lib/utils.ts` — `cn()`, `formatNumber()`, risk/priority → color mappings
- `lib/use-count-up.ts` — small animated-number hook, respects `prefers-reduced-motion`

No backend calls yet — `/api/incidents` etc. don't exist. All data is local to the frontend bundle.

## Files

```text
frontend/app/layout.tsx
frontend/app/page.tsx
frontend/app/globals.css
frontend/next.config.ts                     allowedDevOrigins for public-IP dev access
frontend/components/dashboard/Header.tsx
frontend/components/dashboard/LiveClock.tsx           real-time PKT clock, ticks every 60s
frontend/components/dashboard/HeroRiskCard.tsx
frontend/components/dashboard/StatCard.tsx
frontend/components/dashboard/MapPanel.tsx
frontend/components/dashboard/WeatherPanel.tsx
frontend/components/dashboard/PriorityPanel.tsx
frontend/lib/types.ts
frontend/lib/sample-data.ts
frontend/lib/utils.ts
frontend/lib/use-count-up.ts
```

## Dependencies

Added: `lucide-react` (icons — already in the spec's approved frontend stack, §32). Nothing else new beyond the foundation's Next.js/Tailwind baseline.

## API Endpoints

None consumed yet. Dashboard is fully static/client-rendered from `SAMPLE_INCIDENT`.

## Data Structures

See `lib/types.ts` — `IncidentSummary` is the shape every later component (map, risk model, damage assessment, priorities, AI report/assistant) will populate into instead of the demo fixture.

## Environment Variables

None required.

## Current Implementation

- Full dashboard renders: header, hero risk card (87/100, EXTREME), 4 secondary stat cards, map panel (now a real map — see `docs/03-map`), weather panel (now live — see `docs/07-weather`), priority panel (3 ranked villages).
- Header's timestamp is a real, live-ticking clock in Pakistan Standard Time (`LiveClock`, updates every 60s) — not demo data, unlike the risk/stats side of the header which still carries the "Demo Data" badge.
- Header no longer shows a static incident name — removed once the area switcher made the header's location genuinely dynamic; a fixed "Swat Flood Incident" label next to a now-changeable area was confusing.
- `npm run build` and `npm run lint` both pass clean.
- Verified live over the VM's public IP; fixed a Next.js dev-mode cross-origin asset block (`allowedDevOrigins` in `next.config.ts`) that would otherwise break asset loading when viewed that way.
- Demo data (risk score, population, buildings, roads, priorities) is explicitly labeled ("Demo Data" badge in header) per the spec's fallback-mode rule — never presented as live.

## Known Limitations

- Map panel now renders a real Leaflet map with drawing tools — see `docs/03-map/README.md` (Component 03, superseded the placeholder described in an earlier version of this doc).
- Weather is now live (see `docs/07-weather/README.md`) — everything else (risk score, population, buildings, roads, priorities) is still the `SAMPLE_INCIDENT` fixture, deliberately **not** re-computed when the selected area changes (Components 05–06 don't exist yet, so there's no real per-area risk data to show — only the map and weather actually follow the selection right now).
- Header's location display is now interactive (`AreaSwitcher`, see `docs/03-map/README.md`) instead of static text.
- Single incident only; no incident switching/list view.
- Desktop-first layout per spec §50 (mobile not a design target); it degrades to a single column below `sm`/`lg` breakpoints but isn't tuned for phones.
- `Big Shoulders` font: Next.js can't generate an automatic fallback-metric override for it (harmless build-time warning only, no visual/functional impact).

## Testing

```bash
./dev.sh
# visit http://<host>:3000
```

Build/lint check:

```bash
cd frontend && npm run build && npm run lint
```

## Future Improvements

- Replace `SAMPLE_INCIDENT` (risk score, population, buildings, roads, priorities) with real per-area data once Components 05–06 exist — currently only the map and weather actually follow the selected area; everything else is still fixed demo data.

## Status

`FUNCTIONAL`
