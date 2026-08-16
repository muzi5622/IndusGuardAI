import type { DailyForecastDay } from "@/lib/types";

export function RainOutlook({ days }: { days: DailyForecastDay[] }) {
  if (days.length === 0) return null;

  const max = Math.max(...days.map((d) => d.precipitationMm), 1);
  const total = days.reduce((sum, d) => sum + d.precipitationMm, 0);

  return (
    <div className="border-t border-hairline p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-tertiary">
          {days.length}-Day Rain Outlook
        </span>
        <span className="font-mono text-[11px] text-text-secondary">{Math.round(total)}mm total</span>
      </div>

      <div className="flex h-14 items-end gap-1">
        {days.map((day, i) => {
          const heightPct = Math.max((day.precipitationMm / max) * 100, 3);
          // Forecast skill drops off the further out it goes — faded bars
          // encode that honestly instead of implying flat confidence.
          const confidence = 1 - (i / days.length) * 0.55;
          const weekday = new Date(`${day.date}T00:00:00`).toLocaleDateString("en-US", {
            weekday: "narrow",
          });
          return (
            <div key={day.date} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <div
                className="w-full rounded-t-[1px]"
                style={{ height: `${heightPct}%`, backgroundColor: "var(--amber)", opacity: confidence }}
                title={`${day.date}: ${day.precipitationMm}mm, ${day.tempMinC}–${day.tempMaxC}°C`}
              />
              <span className="font-mono text-[8px] leading-none text-text-tertiary">{weekday}</span>
            </div>
          );
        })}
      </div>

      <p className="mt-2 text-[10px] leading-relaxed text-text-tertiary">
        AI-assisted forecast — confidence decreases beyond ~7 days.
      </p>
    </div>
  );
}
