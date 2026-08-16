from pydantic import BaseModel


class DailyForecastDay(BaseModel):
    date: str
    precipitation_mm: float
    temp_max_c: float
    temp_min_c: float


class WeatherResponse(BaseModel):
    temperature_c: float
    rainfall_mm: float
    forecast_rainfall_mm: float
    humidity_pct: float
    wind_kph: float
    daily_forecast: list[DailyForecastDay]
    is_fallback: bool
