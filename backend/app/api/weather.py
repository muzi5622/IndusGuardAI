from fastapi import APIRouter, Query

from app.schemas.weather import WeatherResponse
from app.services.weather import fetch_weather

router = APIRouter(prefix="/api/weather", tags=["weather"])


@router.get("", response_model=WeatherResponse)
def get_weather(
    lat: float = Query(..., ge=-90, le=90),
    lon: float = Query(..., ge=-180, le=180),
) -> WeatherResponse:
    return fetch_weather(lat, lon)
