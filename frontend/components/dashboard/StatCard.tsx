"use client";

import type { ReactNode } from "react";
import { formatNumber } from "@/lib/utils";
import { useCountUp } from "@/lib/use-count-up";

export function StatCard({
  label,
  value,
  icon,
  delayMs = 0,
}: {
  label: string;
  value: number;
  icon: ReactNode;
  delayMs?: number;
}) {
  const animated = useCountUp(value);

  return (
    <div
      className="animate-rise-in flex flex-col justify-between gap-3 rounded-[3px] border border-hairline bg-panel-raised p-4"
      style={{ animationDelay: `${delayMs}ms` }}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
          {label}
        </span>
        {icon}
      </div>
      <span className="font-display text-3xl font-extrabold leading-none text-text-primary sm:text-4xl">
        {formatNumber(animated)}
      </span>
    </div>
  );
}
