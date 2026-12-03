"use client";

import { useEffect, useState } from "react";

export function LiveClock() {
  const [time, setTime] = useState<string | null>(null);
  const [zone, setZone] = useState("");

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat(undefined, {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());

    setTime(format());
    setZone(
      Intl.DateTimeFormat().resolvedOptions().timeZone?.replace(/_/g, " ") ?? "",
    );
    const id = setInterval(() => setTime(format()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="inline-flex items-center gap-2">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-accent2" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent2" />
      </span>
      {time ?? "--:--:--"}
      {zone ? <span className="text-muted/50">· {zone}</span> : null}
    </span>
  );
}
