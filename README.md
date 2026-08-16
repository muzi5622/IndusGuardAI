# IndusGuard AI

AI-powered disaster intelligence & emergency response platform — hackathon MVP (5–7 day build). Full spec: [`MVP_SPEC.md`](./MVP_SPEC.md).

## Overview

Combines geospatial analysis, ML flood-risk prediction, computer-vision damage assessment, and an LLM-based report/assistant into one incident-centric dashboard.

## Technology Stack

- **Frontend:** Next.js 16, TypeScript, Tailwind CSS
- **Backend:** FastAPI, Pydantic, Uvicorn
- **Maps:** Leaflet + OpenTopoMap (OSM-based terrain tiles), `leaflet-draw`
- **ML/CV:** pretrained models, added per-component
- **LLM:** Azure OpenAI (abstracted behind a backend service, added later)

## Project Structure

```text
indusguard-ai/ (this repo)
├── frontend/     Next.js app
├── backend/      FastAPI app
├── data/         sample/fallback datasets
├── models/       exported ML/CV model artifacts
├── docs/         per-component documentation
├── MVP_SPEC.md
└── .env.example
```

## Setup

### Quick start (both services)

```bash
./dev.sh   # backend :8000 + frontend :3000, Ctrl+C stops both cleanly
```

Requires the venv at `~/.venvs/indusguard-backend` to already exist (see Backend setup below).

### Frontend

```bash
cd frontend
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check
```

### Backend

```bash
cd backend
python3 -m venv ~/.venvs/indusguard-backend   # kept outside the repo so it doesn't clutter `tree`
source ~/.venvs/indusguard-backend/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload   # http://localhost:8000
```

Verify: `GET http://localhost:8000/api/health` → `{"status": "healthy"}`

## Environment Variables

Copy `.env.example` to `.env` and fill in values. Never commit `.env`.

```text
AZURE_OPENAI_ENDPOINT, AZURE_OPENAI_API_KEY, AZURE_OPENAI_DEPLOYMENT   (not wired up yet — Components 12–13)
FLOOD_MODEL_PATH, DAMAGE_MODEL_PATH                                     (not wired up yet — Components 06, 09)
NEXT_PUBLIC_API_BASE_URL                                                (optional — see docs/07-weather)
```

Weather needs no key — it uses Open-Meteo, which is free and keyless.

## Status

**Completed:** 01 — Foundation. 02 — Application Shell + Dashboard. 03 — Interactive Map + Area Selection (+ saved custom areas, population density layer, live roads/bridges layer). 07 — Weather Data (live, Open-Meteo, 15-day forecast).

**In progress:** 05/06 — Geospatial Feature Extraction + Flood Risk Model — design finalized, out for ML/data-science review before implementation (see the technical brief artifact shared alongside this).

**Known issues:** none.

**Next up:** implement 05/06 once review feedback is in.

See `docs/` for per-component documentation.
