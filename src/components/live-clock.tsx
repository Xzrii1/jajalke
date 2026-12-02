"use client";

import { useEffect, useState } from "react";

const TIMEZONE = "Asia/Jakarta";

function formatWaktu(d: Date): string {
  return new Intl.DateTimeFormat("id-ID", {
    timeZone: TIMEZONE,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(d);
}

function formatTanggal(d: Date): string {
  return new Intl.DateTimeFormat("id-ID", {
    timeZone: TIMEZONE,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

export function LiveClock() {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="clay inline-flex shrink-0 items-center gap-3 rounded-2xl px-4 py-2.5">
      <span className="relative flex h-2.5 w-2.5" aria-hidden>
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-violet-500" />
      </span>
      <div className="leading-tight">
        <p className="font-display text-lg font-semibold tabular-nums tracking-tight text-violet-950">
          {formatWaktu(now)}
        </p>
        <p className="text-xs font-medium uppercase tracking-wider text-violet-600">
          {formatTanggal(now)}
        </p>
      </div>
    </div>
  );
}
