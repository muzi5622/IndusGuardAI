import type { DailyForecastDay, WeatherData } from "./types";

// No reverse proxy in front of the backend yet, so the browser talks to
// port 8000 directly. NEXT_PUBLIC_API_BASE_URL overrides this (e.g. once
// Nginx exists); otherwise this derives it from whatever host the page
// itself was loaded from, so it works the same over localhost or the
// VM's public IP without hardcoding either.
function apiBase(): string {
  if (process.env.NEXT_PUBLIC_API_BASE_URL) return process.env.NEXT_PUBLIC_API_BASE_URL;
  if (typeof window !== "undefined") return `http://${window.location.hostname}:8000`;
  return "http://localhost:8000";
}

interface DailyForecastApiDay {
  date: string;
  precipitation_mm: number;
  temp_max_c: number;
  temp_min_c: number;
}

interface WeatherApiResponse {
  temperature_c: number;
  rainfall_mm: number;
  forecast_rainfall_mm: number;
  humidity_pct: number;
  wind_kph: number;
  daily_forecast: DailyForecastApiDay[];
  is_fallback: boolean;
}

export async function fetchWeather(
  lat: number,
  lon: number,
): Promise<{ weather: WeatherData; isFallback: boolean }> {
  const res = await fetch(`${apiBase()}/api/weather?lat=${lat}&lon=${lon}`);
  if (!res.ok) throw new Error(`weather request failed: ${res.status}`);
  const data: WeatherApiResponse = await res.json();
  const dailyForecast: DailyForecastDay[] = data.daily_forecast.map((d) => ({
    date: d.date,
    precipitationMm: d.precipitation_mm,
    tempMaxC: d.temp_max_c,
    tempMinC: d.temp_min_c,
  }));
  return {
    weather: {
      temperatureC: data.temperature_c,
      rainfallMm: data.rainfall_mm,
      forecastRainfallMm: data.forecast_rainfall_mm,
      humidityPct: data.humidity_pct,
      windKph: data.wind_kph,
      dailyForecast,
    },
    isFallback: data.is_fallback,
  };
}
