"use client";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

const format = () =>
  new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: site.timeZone }).format(new Date());

/** Live clock for Bahir Dar. Renders nothing on the server to avoid a hydration mismatch. */
export default function LocalTime({ className = "" }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    setTime(format());
    const id = setInterval(() => setTime(format()), 15_000);
    return () => clearInterval(id);
  }, []);
  return (
    <time className={`tabular-nums ${className}`} suppressHydrationWarning>
      {time ?? "--:--"}
    </time>
  );
}
