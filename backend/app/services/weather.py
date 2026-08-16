from datetime import date, timedelta

import requests

from app.schemas.weather import DailyForecastDay, WeatherResponse

OPEN_METEO_URL = "https://api.open-meteo.com/v1/forecast"
FORECAST_DAYS = 15

# Matches the frontend's original demo fixture (Swat) — used only if the
# live call fails, per the spec's fallback-mode rule: the app must keep
# working, but must never present fallback data as if it were live.
_FALLBACK_DAILY_MM = [9, 11, 8, 6, 5, 7, 4, 3, 2, 4, 6, 9, 12, 10, 5]

FALLBACK_WEATHER = WeatherResponse(
    temperature_c=24,
    rainfall_mm=142,
    forecast_rainfall_mm=88,
    humidity_pct=78,
    wind_kph=18,
    daily_forecast=[
        DailyForecastDay(
            date=(date.today() + timedelta(days=i)).isoformat(),
            precipitation_mm=mm,
            temp_max_c=30,
            temp_min_c=22,
        )
        for i, mm in enumerate(_FALLBACK_DAILY_MM)
    ],
    is_fallback=True,
)


def fetch_weather(lat: float, lon: float) -> WeatherResponse:
    try:
        response = requests.get(
            OPEN_METEO_URL,
            params={
                "latitude": lat,
                "longitude": lon,
                "current": "temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m",
                "hourly": "precipitation",
                "daily": "precipitation_sum,temperature_2m_max,temperature_2m_min",
                "forecast_days": FORECAST_DAYS,
                "timezone": "auto",
            },
            timeout=6,
        )
        response.raise_for_status()
        data = response.json()

        current = data["current"]
        forecast_rainfall = sum(data["hourly"]["precipitation"])

        daily = data["daily"]
        daily_forecast = [
            DailyForecastDay(
                date=daily["time"][i],
                precipitation_mm=daily["precipitation_sum"][i],
                temp_max_c=daily["temperature_2m_max"][i],
                temp_min_c=daily["temperature_2m_min"][i],
            )
            for i in range(len(daily["time"]))
        ]

        return WeatherResponse(
            temperature_c=current["temperature_2m"],
            rainfall_mm=current["precipitation"],
            forecast_rainfall_mm=round(forecast_rainfall, 1),
            humidity_pct=current["relative_humidity_2m"],
            wind_kph=current["wind_speed_10m"],
            daily_forecast=daily_forecast,
            is_fallback=False,
        )
    except (requests.RequestException, KeyError, ValueError, IndexError):
        return FALLBACK_WEATHER
