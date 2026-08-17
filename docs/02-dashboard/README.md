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
- `components/dashboard/` — `Header`, `HeroRiskCard`, `StatCard`, `MapPanel`, `WeatherPanel`, `PriorityPanel`, `LiveClock`, `DischargePanel`. The ones with live/animated state (`HeroRiskCard`, `StatCard` — count-up; `LiveClock` — ticks every minute; `MapPanel`, `WeatherPanel` — live data) are client components; `Header` itself stays a server component and composes client children (`AreaSwitcher`, `LiveClock`) — same pattern as `MapPanel`/`WeatherPanel` composing into the page. `AreaSwitcher` and `RainOutlook` are documented in `docs/03-map` and `docs/07-weather` respectively, since they're owned by those components' data (selection state, weather data) even though they render inside the dashboard shell.

**Customizable layout — map-only resize, drag-to-reorder everywhere (`ResizableBox`, `SortableBox`, `DashboardGrid`, `LayoutEditToggle`, `lib/layout-edit-context.tsx`, `lib/resizable-box.ts`, `lib/dashboard-layout.ts`).** Landed here after a few iterations that tried resizing *and* auto-shrinking-to-fit *every* box — each round fixed the previous bug but surfaced a new one (a resizable-panel-group library collapsing the whole dashboard to slivers; a `transform: scale()` + `justify-content: center` combo clipping content because flexbox centers pre-transform size, not the visually-shrunk result; guessed pixel defaults leaving structural dead space that centering just redistributed instead of removing). Rather than keep chasing that, scope got cut to what's actually reliable:

- **Only the map (`resizable` prop on `ResizableBox`) is user-resizable** — drag its bottom-right corner (native browser `resize`, gated behind Customize mode). Its default height (no saved value yet) is computed from the actual viewport at mount — `window.innerHeight` minus wherever the box happens to start on the page — so it fills down to the bottom of whatever screen it's on, rather than a guessed pixel number that's inevitably right for some screens and wrong for others. A **real bug this surfaced**: the map used to also carry `flex-grow` (to absorb leftover column space) *and* be resizable on the same element — those two fight each other, since flex-grow keeps re-expanding the item to fill the container on every layout pass, silently overriding whatever height a resize drag just set. That's why the resize handle appeared completely inert. Fixed by dropping flex-grow entirely and using the viewport-fit default instead — the map no longer participates in "absorb leftover column space," but its resize handle actually works now, which matters more.
- **Every other box renders at its natural size, same as the original pre-customization layout** — no scale transform, no guessed default, no resize handle. `useResizableHeight`'s `enabled` flag is `false` for these, which makes it a full no-op (doesn't even read `localStorage`) — important because a box that *was* resizable during an earlier iteration could still have a stale saved height sitting in a browser's storage, and it must never apply once that box isn't resizable anymore.
- **All boxes stay draggable to reorder**, independent of the above — `SortableBox`/`DashboardGrid` (`@dnd-kit/core` + `@dnd-kit/sortable`) handle this uniformly regardless of a box's resize status. `page.tsx` builds a `Record<string, ReactNode>` mapping box id → its composed content; `DashboardGrid` owns `{ primary: string[], secondary: string[] }` (persisted to `localStorage` as `indusguard.dashboardLayout`, saved immediately on drop, no explicit Save step needed) and renders each column as a `SortableContext`. Cross-column moves work (drag a sidebar box into the main column or vice versa) via a single `onDragEnd` handler that reorders within a column or splices between two — no live cross-container preview while still dragging over the other column, a deliberate scope cut; the move still lands correctly on drop. Verified `DndContext`/`SortableContext` don't break the 8/4 CSS Grid split by reading the library source directly — neither renders a wrapping DOM element, so the column `<div>`s stay direct grid children.
- A **Reset** button (next to Save Layout, in Customize mode) clears every saved height and the saved box order, then reloads.
- A **Cancel** button discards whatever changed during the current Customize session — different from Reset, which goes to defaults; Cancel goes back to *whatever it was right before this edit session started*. Both the map's resize (`useResizableHeight`) and box reordering (`DashboardGrid`) snapshot their current state the moment `isEditing` becomes true, and restore that snapshot when `cancelSignal` changes. This required switching reordering from "persist immediately on every drop" to the same deferred pattern resize already used (live in memory while editing, only written to `localStorage` on Save) — otherwise Cancel would have nothing consistent to undo, since drops were committing themselves independently of any Save/Cancel decision.

**Why heights are set imperatively, not via React state:** each resizable box's height is set once via `el.style.height` in a ref effect (from `localStorage`, or the map's default), never through a React-state-bound `style` prop. Binding it to state would mean any unrelated re-render reapplies the old value and visibly fights the browser's own native resize handle.

**`DischargePanel`** — a sidebar panel showing river discharge readings at 12 major Pakistani barrages/dams (Tarbela, Chashma, Guddu, Kotri, Mangla, etc.), sourced from PMD's Flood Forecasting Division. Data lives in `lib/discharge-data.ts` as a **manually captured snapshot, not a live feed** — the source endpoint (`ffd.pmd.gov.pk/staff/discharge-report-carousel/data`) is Cloudflare-protected and session-gated (the `/staff/` path suggests it's an internal dashboard, not a published public API), and its `cf_clearance` cookie is short-lived and tied to the browser/IP that solved the challenge. Building an automated scraper against a protected, session-bound, staff-facing endpoint isn't something this project does, even though the specific data is legitimate and valuable — so this stays a labeled snapshot ("Official Record" badge, capture date shown) until/unless PMD publishes something genuinely public to poll. Flood classification (NORMAL/LOW/MEDIUM/HIGH — PMD's own scale, where NORMAL is the safe baseline and LOW already means "Low Flood," not "low risk") is mapped to color via `FLOOD_LEVEL_STYLES` in `lib/utils.ts`, kept deliberately separate from the app's own `RiskLevel` scale rather than force-mapped onto it. Column semantics (which of the two discharge readings is "current" vs "prior") are inferred from the badge's position in the source HTML, not confirmed against actual table headers — flagged as an assumption, not a fact.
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
frontend/components/dashboard/DischargePanel.tsx
frontend/lib/discharge-data.ts                         manual snapshot, see note above
frontend/components/dashboard/ResizableBox.tsx
frontend/components/dashboard/LayoutEditToggle.tsx
frontend/lib/layout-edit-context.tsx
frontend/lib/resizable-box.ts
frontend/lib/dashboard-layout.ts
frontend/components/dashboard/DashboardGrid.tsx
frontend/components/dashboard/SortableBox.tsx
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
- Default box arrangement: map alone in the main column (fills to the screen's bottom edge), risk/stats + weather + priority + river discharge stacked in the sidebar — see `lib/dashboard-layout.ts`'s `DEFAULT_LAYOUT`.
- Below the `lg` breakpoint (~1024px), the dashboard doesn't render at all — a "please use a desktop" message shows instead (`app/layout.tsx`, pure CSS `hidden lg:flex` / `lg:hidden` toggle, no JS). Matches spec §50 — desktop is the primary target, mobile was never a design goal here, so a clear message beats a half-working squeeze.
- Header's timestamp is a real, live-ticking clock in Pakistan Standard Time (`LiveClock`, updates every 60s) — not demo data, unlike the risk/stats side of the header which still carries the "Demo Data" badge.
- Header no longer shows a static incident name — removed once the area switcher made the header's location genuinely dynamic; a fixed "Swat Flood Incident" label next to a now-changeable area was confusing.
- `npm run build` and `npm run lint` both pass clean.
- Verified live over the VM's public IP; fixed a Next.js dev-mode cross-origin asset block (`allowedDevOrigins` in `next.config.ts`) that would otherwise break asset loading when viewed that way.
- Demo data (risk score, population, buildings, roads, priorities) is explicitly labeled ("Demo Data" badge in header) per the spec's fallback-mode rule — never presented as live.

## Known Limitations

- Map panel now renders a real Leaflet map with drawing tools — see `docs/03-map/README.md` (Component 03, superseded the placeholder described in an earlier version of this doc).
- Weather is now live (see `docs/07-weather/README.md`) — everything else (risk score, population, buildings, roads, priorities) is still the `SAMPLE_INCIDENT` fixture, deliberately **not** re-computed when the selected area changes (Components 05–06 don't exist yet, so there's no real per-area risk data to show — only the map and weather actually follow the selection right now).
- Header's location display is now interactive (`AreaSwitcher`, see `docs/03-map/README.md`) instead of static text.
- River discharge data (`DischargePanel`) is a manually captured snapshot, not live — updating it means re-capturing from PMD's staff dashboard by hand (or finding a genuinely public PMD endpoint to poll instead). Not wired to area selection at all — it always shows the same fixed set of 12 sites regardless of what's selected on the map.
- Single incident only; no incident switching/list view.
- Desktop-first layout per spec §50 (mobile not a design target); it degrades to a single column below `sm`/`lg` breakpoints but isn't tuned for phones.
- `Big Shoulders` font: Next.js can't generate an automatic fallback-metric override for it (harmless build-time warning only, no visual/functional impact).

## Testing

```bash
./dev.sh
# visit http://<host>:3000
# — click the gear icon in the header (Customize mode)
# — only the map should show a resize handle (bottom-right corner);
#   other boxes should NOT show a dashed outline or resize handle
# — drag any box (including non-resizable ones) by its top-center grip
#   to reorder it, including moving it into the other column
# — resize the map, click "Save Layout" — reload, map keeps its size
# — click Reset — map (and order) snap back to defaults after reload
# — enter Customize mode, resize the map and drag a box to reorder it,
#   then click Cancel — both should revert to how they looked when you
#   entered Customize mode this time (not necessarily the defaults)
# — resize the browser window (or devtools' device toolbar) below
#   ~1024px wide — dashboard should be replaced by the "desktop
#   required" message, not a squeezed/broken layout
```

Build/lint check:

```bash
cd frontend && npm run build && npm run lint
```

## Future Improvements

- Replace `SAMPLE_INCIDENT` (risk score, population, buildings, roads, priorities) with real per-area data once Components 05–06 exist — currently only the map and weather actually follow the selected area; everything else is still fixed demo data.

## Status

`FUNCTIONAL`
