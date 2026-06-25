"use client";

import { useEffect, useState } from "react";

const EVENT_DATE = new Date(2026, 6, 15, 17, 0, 0);

function getTimeLeft(now: number) {
  const diff = EVENT_DATE.getTime() - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const units = [
  { key: "days", label: "күн" },
  { key: "hours", label: "саат" },
  { key: "minutes", label: "мүнөт" },
  { key: "seconds", label: "секунд" },
] as const;

export function Countdown() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const timeLeft = getTimeLeft(now);

  return (
    <div className="grid grid-cols-4 gap-2" suppressHydrationWarning>
      {units.map((u) => (
        <div key={u.key} className="text-center">
          <div className="font-serif text-3xl font-semibold tabular-nums text-gold">
            {timeLeft[u.key]}
          </div>
          <div className="mt-1 text-[10px] uppercase tracking-widest text-ink-muted">
            {u.label}
          </div>
        </div>
      ))}
    </div>
  );
}
