# Foundation

## Start Here

This component is the project scaffold: repo layout, Next.js frontend init, FastAPI backend init, env config, and a health check. No application features live here.

Main entry points:

```text
frontend/app/page.tsx
backend/app/main.py
```

## Overview

Bare-bones Next.js + FastAPI scaffold with a working build and a `/api/health` endpoint. Nothing incident-related is implemented yet.

## Purpose

Every later component (dashboard, map, ML, CV, AI) builds on this scaffold. It establishes the tech stack, folder layout, and env-var pattern used throughout the project.

## User Flow

```text
Developer runs frontend + backend
        ↓
Frontend loads default Next.js page
        ↓
Frontend/browser can reach backend at /api/health
        ↓
Confirms both stacks are wired correctly
```

## Architecture

- `frontend/` — Next.js 16 (App Router) + TypeScript + Tailwind CSS, default starter page, no custom UI yet.
- `backend/` — FastAPI app with CORS enabled for `http://localhost:3000`, single health route.
- No shared incident state, no database, no external API calls yet.

## Files

```text
frontend/app/page.tsx          default Next.js starter page (unmodified)
frontend/package.json
backend/app/main.py            FastAPI app + /api/health
backend/requirements.txt
dev.sh                         starts backend + frontend together, cleans up on Ctrl+C
.env.example
.gitignore
```

## Dependencies

**Frontend:** next, react, react-dom, typescript, tailwindcss, eslint (all from `create-next-app` defaults).

**Backend:** fastapi, uvicorn[standard], pydantic, python-dotenv.

## API Endpoints

```text
GET /api/health
```

Request: none.
Response: `{"status": "healthy"}`
Purpose: confirms the backend process is up; used by later components/deploy checks.

## Data Structures

None yet — no incident model in this component.

## Environment Variables

None required to run this component. `.env.example` lists variables future components will need (LLM, weather, model paths) — none are read yet.

## Current Implementation

- Frontend builds successfully (`npm run build`).
- Backend starts (`uvicorn app.main:app --reload`) and `/api/health` returns 200.
- Git repo initialized at project root, `main` branch.

## Known Limitations

> This section is a snapshot of the foundation as it stood when this component was completed. Later components (02 onward) have since built the dashboard, map, and weather integration described as missing below — see `README.md` at the repo root for current status, or `docs/02-dashboard` onward for what's actually there now.

- No shared Incident object yet.
- No map, dashboard, or any product feature.
- Node 20.20.2 required (installed via NodeSource; Ubuntu 24.04's default apt `nodejs` is 18.19.1, too old for Next.js 16).
- Backend venv lives at `~/.venvs/indusguard-backend`, outside the repo (keeps it out of `tree`/editor file lists). Anyone setting up a fresh clone needs to recreate it there — it's not portable via `mv`/copy since venvs bake in absolute interpreter paths.
- No shadcn/ui, Leaflet, Recharts, or other feature-specific dependencies installed yet — deferred to the components that need them.

## Testing

```bash
cd frontend && npm run build
cd backend && source ~/.venvs/indusguard-backend/bin/activate && uvicorn app.main:app --reload
curl http://localhost:8000/api/health
```

## Future Improvements

N/A — scaffold only, superseded by each subsequent component.

## Status

`COMPLETED`
