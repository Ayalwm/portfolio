"use client";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

const format = () =>
  new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: site.timeZone }).format(new Date());

/**
 * Live local time in Bahir Dar. The static HTML (what crawlers and no-JS
 * visitors see) shows the time zone instead of an empty placeholder.
 */
export default function LocalTime({ className = "" }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => {
      try {
        setTime(format());
      } catch {
        setTime(null);
      }
    };
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className={`tabular-nums ${className}`} aria-label={time ? `Local time in Bahir Dar ${time}` : "Bahir Dar time zone, UTC+3"}>
      {time ?? "UTC+3"}
    </span>
  );
}
