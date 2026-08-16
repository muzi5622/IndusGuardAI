#!/usr/bin/env bash
# Starts backend (FastAPI) + frontend (Next.js) together for local development.
# Usage: ./dev.sh

set -e
set -m  # each backgrounded job gets its own process group, so cleanup can kill it and all its children

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
VENV_PATH="$HOME/.venvs/indusguard-backend"
BACKEND_PORT=8000
FRONTEND_PORT=3000

if [ ! -f "$VENV_PATH/bin/activate" ]; then
  echo "Backend venv not found at $VENV_PATH"
  echo "Create it first:"
  echo "  python3 -m venv $VENV_PATH"
  echo "  source $VENV_PATH/bin/activate && pip install -r backend/requirements.txt"
  exit 1
fi

cleanup() {
  echo ""
  echo "Stopping backend and frontend..."
  # Kill each job's whole process group (Next.js/uvicorn spawn child workers
  # that can outlive the top-level PID if only that PID is signaled).
  kill -- "-$BACKEND_PID" "-$FRONTEND_PID" 2>/dev/null
  wait "$BACKEND_PID" "$FRONTEND_PID" 2>/dev/null
  # Fallback: make sure nothing is left listening on our dev ports.
  fuser -k "${BACKEND_PORT}/tcp" "${FRONTEND_PORT}/tcp" 2>/dev/null
  true
}
trap cleanup EXIT INT TERM

source "$VENV_PATH/bin/activate"

echo "Starting backend  -> http://0.0.0.0:${BACKEND_PORT}  (/api/health)"
(cd "$PROJECT_ROOT/backend" && uvicorn app.main:app --reload --host 0.0.0.0 --port "$BACKEND_PORT") &
BACKEND_PID=$!

echo "Starting frontend -> http://0.0.0.0:${FRONTEND_PORT}"
(cd "$PROJECT_ROOT/frontend" && npm run dev -- --hostname 0.0.0.0 --port "$FRONTEND_PORT") &
FRONTEND_PID=$!

wait "$BACKEND_PID" "$FRONTEND_PID"
