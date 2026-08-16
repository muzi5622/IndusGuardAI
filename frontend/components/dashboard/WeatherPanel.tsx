"use client";

import { useEffect, useState } from "react";
import { CloudRain, Droplets, Thermometer, Umbrella, Wind } from "lucide-react";
import type { WeatherData } from "@/lib/types";
import { fetchWeather } from "@/lib/api";
import { featureCentroid } from "@/lib/geo";
import { useArea } from "@/lib/area-context";
import { RainOutlook } from "./RainOutlook";

const SWAT_CENTER: [number, number] = [34.7717, 72.3604];

// Used only if the backend itself is unreachable (network error) — the
// backend already has its own fallback for when the live weather API
// fails, so this is the last line of defense, not the usual path.
const OFFLINE_FALLBACK: WeatherData = {
  temperatureC: 24,
  rainfallMm: 142,
  forecastRainfallMm: 88,
  humidityPct: 78,
  windKph: 18,
};

type Status = "loading" | "live" | "fallback";

const STATUS_STYLE: Record<Status, { label: string; color: string }> = {
  loading: { label: "Loading…", color: "var(--text-tertiary)" },
  live: { label: "Live", color: "var(--risk-low)" },
  fallback: { label: "Fallback data", color: "var(--amber)" },
};

export function WeatherPanel() {
  const { selection } = useArea();
  const [weather, setWeather] = useState<WeatherData>(OFFLINE_FALLBACK);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    const [lat, lon] = selection ? featureCentroid(selection.feature) : SWAT_CENTER;
    let cancelled = false;
    queueMicrotask(() => {
      if (!cancelled) setStatus("loading");
    });

    fetchWeather(lat, lon)
      .then(({ weather: data, isFallback }) => {
        if (cancelled) return;
        setWeather(data);
        setStatus(isFallback ? "fallback" : "live");
      })
      .catch(() => {
        if (cancelled) return;
        setWeather(OFFLINE_FALLBACK);
        setStatus("fallback");
      });

    return () => {
      cancelled = true;
    };
  }, [selection]);

  const metrics = [
    { label: "Temperature", value: `${weather.temperatureC}°C`, icon: Thermometer },
    { label: "Rainfall", value: `${weather.rainfallMm}mm`, icon: CloudRain },
    { label: "Forecast (24h)", value: `${weather.forecastRainfallMm}mm`, icon: Umbrella },
    { label: "Humidity", value: `${weather.humidityPct}%`, icon: Droplets },
    { label: "Wind", value: `${weather.windKph} km/h`, icon: Wind },
  ];

  return (
    <div
      className="animate-rise-in rounded-[3px] border border-hairline bg-panel-raised"
      style={{ animationDelay: "220ms" }}
    >
      <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-text-secondary">
          Weather
        </span>
        <span
          className="font-mono text-[10px] uppercase tracking-[0.14em]"
          style={{ color: STATUS_STYLE[status].color }}
        >
          {STATUS_STYLE[status].label}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-px bg-hairline">
        {metrics.map(({ label, value, icon: Icon }) => (
          <div key={label} className="flex flex-col gap-2 bg-panel-raised p-4">
            <Icon className="h-4 w-4 text-amber" strokeWidth={1.5} />
            <span className="font-mono text-lg font-medium text-text-primary">{value}</span>
            <span className="text-[11px] text-text-tertiary">{label}</span>
          </div>
        ))}
      </div>

      {weather.dailyForecast && <RainOutlook days={weather.dailyForecast} />}
    </div>
  );
}
