# Weather Data

## Start Here

Live weather for whatever area is currently selected on the map (or Swat, by default). Backend calls Open-Meteo; frontend fetches through the backend, never directly.

Main entry points:

```text
backend/app/services/weather.py
backend/app/api/weather.py
frontend/components/dashboard/WeatherPanel.tsx
frontend/lib/api.ts
```

## Overview

`GET /api/weather?lat=&lon=` returns current temperature, rainfall, 24h forecast rainfall, humidity, wind, and a **15-day daily forecast** (precipitation sum + temp range per day) for a coordinate. The dashboard's Weather Panel calls it for the centroid of the currently selected area (district, custom drawn shape, or saved area), falling back to Swat's coordinates when nothing is selected. The 15-day outlook renders as a fading bar strip — bars dim further out, encoding that forecast confidence drops with distance rather than implying flat certainty.

## Purpose

Two things at once: it's Component 07 from the spec (the dashboard weather panel), and `rainfall_mm`/`forecast_rainfall_mm` are two of the six inputs the flood-risk model (Components 05–06, not yet built) will need. Building this now means that model can just call the same service instead of a second weather integration.

## User Flow

```text
Dashboard loads (or user changes the selected area)
        ↓
Frontend computes the area's centroid
        ↓
GET /api/weather?lat=&lon=  (frontend → backend)
        ↓
Backend calls Open-Meteo  (backend → live API)
        ↓
On success: live data, "Live" badge
On failure: backend's own fallback values, "Fallback data" badge
On network failure (backend unreachable): frontend's own last-resort fallback
```

## Architecture

- `backend/app/services/weather.py` — `fetch_weather(lat, lon)`. One combined Open-Meteo call (`current` + `hourly` + `daily`, `forecast_days=15`) rather than separate requests. Catches `RequestException`/`KeyError`/`ValueError`/`IndexError`, returns a fixed fallback (`is_fallback: true`, including a synthetic 15-day fallback series) on any failure rather than raising. 6-second timeout.
- `backend/app/schemas/weather.py` — `WeatherResponse` + `DailyForecastDay` Pydantic models.
- `backend/app/api/weather.py` — thin `GET /api/weather` route, `lat`/`lon` query params.
- `frontend/lib/api.ts` — `fetchWeather(lat, lon)`. Also owns `apiBase()`: derives the backend URL from `window.location.hostname` unless `NEXT_PUBLIC_API_BASE_URL` is set, so it works over both localhost and the public IP without hardcoding either.
- `frontend/components/dashboard/WeatherPanel.tsx` — client component; re-fetches whenever the shared area selection (`lib/area-context.tsx`) changes; three states shown via a small status label: `Loading…` / `Live` / `Fallback data`.
- `frontend/components/dashboard/RainOutlook.tsx` — the 15-day bar strip. Bar opacity fades from full at day 1 to ~45% at day 15, a deliberate encoding of forecast confidence dropping off, not a decorative gradient.
- `frontend/lib/geo.ts` — `featureCentroid()`, a cheap "average every ring coordinate" centroid (not area-weighted) — accurate enough for a weather lookup, avoids pulling in a geometry library.

## Files

```text
backend/app/services/weather.py
backend/app/schemas/weather.py
backend/app/api/weather.py
backend/app/main.py                    (router registration)
backend/requirements.txt               (+requests)
frontend/lib/api.ts
frontend/lib/geo.ts
frontend/components/dashboard/WeatherPanel.tsx
```

## Dependencies

Backend: `requests` (sync HTTP client — simple `def` route, FastAPI runs it in a threadpool automatically, no need for `httpx`/async here).

## API Endpoints

```text
GET /api/weather?lat={float}&lon={float}
```

Response:

```json
{
  "temperature_c": 25.0,
  "rainfall_mm": 0.0,
  "forecast_rainfall_mm": 3.0,
  "humidity_pct": 94.0,
  "wind_kph": 3.1,
  "daily_forecast": [
    { "date": "2026-08-17", "precipitation_mm": 3.0, "temp_max_c": 30.9, "temp_min_c": 23.5 },
    { "...": "…13 more days, 15 total" }
  ],
  "is_fallback": false
}
```

## Data Structures

See above — `WeatherResponse` (backend) maps 1:1 to `WeatherData` (frontend, `lib/types.ts`), field names translated from snake_case to camelCase in `lib/api.ts`.

## Environment Variables

None. Open-Meteo is free and keyless — `.env.example`'s old `WEATHER_API_KEY` placeholder was removed since nothing reads it.

## Current Implementation

- Live weather confirmed working for Swat coordinates and reachable via the VM's public IP with CORS open.
- Fallback path is real, not theoretical: any Open-Meteo failure (timeout, bad response) returns clearly-marked fallback data instead of crashing the panel, per the spec's fallback-mode rule.
- Weather panel re-fetches on every area-selection change (map draw, boundary search, or saved-area pick).

## Known Limitations

- No caching — every selection change is a fresh Open-Meteo call. Fine at hackathon scale, would need caching/rate-limit awareness at real scale.
- `forecast_rainfall_mm` is a naive sum of the next 24 hourly precipitation values, not a proper meteorological forecast total.

## Testing

```bash
curl "http://localhost:8000/api/weather?lat=34.7717&lon=72.3604"
```

Or via the dashboard: change the selected area (search a district, draw a shape) and watch the Weather panel's status badge and values update.

## Future Improvements

- Feed `rainfall_mm`/`forecast_rainfall_mm` — and now `daily_forecast` (15-day precipitation outlook) — into the flood-risk model once Components 05–06 are built. Worth flagging to whoever's reviewing the model brief: this wasn't available when that brief was written.
- Consider caching per-coordinate results briefly to reduce redundant calls.

## Status

`FUNCTIONAL`
