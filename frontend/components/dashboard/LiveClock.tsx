"use client";

import { useEffect, useState } from "react";

const PKT_FORMATTER = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Karachi",
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

function formatPkt(date: Date): string {
  return `${PKT_FORMATTER.format(date)} PKT`;
}

// Renders nothing until mount (server and first client render must match
// to avoid a hydration mismatch — "now" isn't knowable on the server),
// then ticks for real. Pakistan Standard Time is a fixed UTC+5, no DST,
// but Intl's Asia/Karachi timezone handles that correctly regardless.
export function LiveClock() {
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setLabel(formatPkt(new Date()));
    tick();
    const interval = setInterval(tick, 60_000);
    return () => clearInterval(interval);
  }, []);

  return <span className="font-mono text-[11px]">{label ?? "…"}</span>;
}
