from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import weather

app = FastAPI(title="IndusGuard AI API")

app.add_middleware(
    CORSMiddleware,
    # Wide open for the hackathon demo (no auth/cookies in play). Tighten
    # this to explicit origins before any real deployment.
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(weather.router)


@app.get("/api/health")
def health():
    return {"status": "healthy"}
