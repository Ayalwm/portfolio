"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

type Screen = { src: string; caption: string };

/** Tap, click, swipe or use arrow keys to walk through real app screens. */
export default function PhoneDemo({ screens, label }: { screens: Screen[]; label: string }) {
  const [i, setI] = useState(0);
  const startX = useRef<number | null>(null);
  const go = (d: number) => setI((v) => (v + d + screens.length) % screens.length);

  return (
    <div className="flex flex-col items-center">
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          else go(1);
        }}
        className="relative w-[min(78vw,20rem)] cursor-pointer select-none rounded-[2.4rem] bg-ink p-2.5 shadow-[0_50px_90px_-30px_rgba(0,0,0,0.55)] outline-offset-4 transition-transform duration-500 hover:-translate-y-1"
      >
        <div className="relative aspect-[9/16] overflow-hidden rounded-[1.9rem] bg-white">
          {screens.map((s, idx) => (
            <Image
              key={s.src}
              src={s.src}
              alt={`Tailors app: ${s.caption}`}
              fill
              priority={idx === 0}
              sizes="320px"
              draggable={false}
              className={`object-cover object-top transition-[opacity,transform] duration-500 ease-out ${
                idx === i ? "scale-100 opacity-100" : "scale-[1.02] opacity-0"
              }`}
              aria-hidden={idx !== i}
            />
          ))}
        </div>
      </div>

      <p className="mt-8 min-h-[3rem] max-w-xs text-center font-serif text-2xl leading-tight" aria-live="polite">
        {screens[i].caption}
      </p>

      <div className="mt-5 flex items-center gap-5">
        <button type="button" onClick={() => go(-1)} aria-label="Previous screen" className="grid h-10 w-10 place-items-center border border-current transition-colors hover:bg-ink hover:text-ivory">
          <ArrowLeft size={16} strokeWidth={1.5} />
        </button>
        <div className="flex gap-1.5" aria-hidden>
          {screens.map((s, idx) => (
            <span key={s.src} className={`h-1 transition-all duration-500 ${idx === i ? "w-6 bg-accent" : "w-2 bg-current opacity-30"}`} />
          ))}
        </div>
        <button type="button" onClick={() => go(1)} aria-label="Next screen" className="grid h-10 w-10 place-items-center border border-current transition-colors hover:bg-ink hover:text-ivory">
          <ArrowRight size={16} strokeWidth={1.5} />
        </button>
      </div>
      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] opacity-60">
        {String(i + 1).padStart(2, "0")} / {String(screens.length).padStart(2, "0")} · tap the phone · sample data
      </p>
    </div>
  );
}
