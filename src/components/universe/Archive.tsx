"use client";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { archive } from "@/content/site";

// Each kind of stage is a different cloth.
const fabric: Record<string, { bg: string; ink: string; name: string }> = {
  study: {
    name: "Study · green twill",
    ink: "#efe6d2",
    bg: "repeating-linear-gradient(45deg, rgba(255,255,255,0.07) 0 2px, transparent 2px 6px), #173a2b",
  },
  work: {
    name: "Work · navy herringbone",
    ink: "#efe6d2",
    bg: "repeating-linear-gradient(60deg, rgba(255,255,255,0.08) 0 2px, transparent 2px 7px), repeating-linear-gradient(-60deg, rgba(255,255,255,0.05) 0 2px, transparent 2px 7px), #0d2340",
  },
  build: {
    name: "Built · rust canvas",
    ink: "#f6efe0",
    bg: "repeating-linear-gradient(0deg, rgba(0,0,0,0.1) 0 1px, transparent 1px 4px), repeating-linear-gradient(90deg, rgba(0,0,0,0.1) 0 1px, transparent 1px 4px), #b3361a",
  },
  company: {
    name: "Company · gold linen",
    ink: "#171614",
    bg: "repeating-linear-gradient(0deg, rgba(0,0,0,0.06) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgba(255,255,255,0.12) 0 1px, transparent 1px 5px), #e0a54a",
  },
};

/** The journey as a swatch book: pick a swatch; its hang tag tells the story. */
export default function Archive() {
  const [i, setI] = useState(archive.length - 1);
  const s = archive[i];
  const go = (d: number) => setI((v) => Math.min(archive.length - 1, Math.max(0, v + d)));

  return (
    <section id="archive" aria-labelledby="archive-title" className="relative overflow-hidden bg-[#e7dcc4] text-ink">
      <div aria-hidden className="pattern-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-frame px-5 py-24 md:px-10 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="archive-title" className="font-serif text-[clamp(3rem,8vw,7rem)] uppercase leading-[0.85] tracking-[-0.03em]">
            Archive
          </h2>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/60">A swatch book, 2021 → now · pick a swatch, or use ← →</p>
        </div>

        {/* swatches on a rail */}
        <div className="relative mt-14">
          <div aria-hidden className="absolute inset-x-0 top-3 h-1 rounded-full bg-ink/80" />
          <ol
            role="tablist"
            aria-label="Journey entries"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                go(1);
              }
              if (e.key === "ArrowLeft") {
                e.preventDefault();
                go(-1);
              }
            }}
            className="no-scrollbar relative flex gap-3 overflow-x-auto pb-4 pt-1 md:gap-4"
          >
            {archive.map((a, idx) => {
              const f = fabric[a.kind];
              const on = idx === i;
              return (
                <li key={a.title} className="flex shrink-0 flex-col items-center">
                  <span aria-hidden className="h-5 w-1.5 rounded-sm bg-ink/70" />
                  <button
                    role="tab"
                    aria-selected={on}
                    aria-controls="archive-record"
                    tabIndex={on ? 0 : -1}
                    onClick={() => setI(idx)}
                    className={`pinked flex h-40 w-28 flex-col justify-between p-3 text-left transition-transform duration-500 ease-out md:h-48 md:w-32 ${on ? "translate-y-3" : "hover:translate-y-1.5"}`}
                    style={{ background: f.bg, color: f.ink, transformOrigin: "top center", rotate: on ? "-3deg" : "0deg" }}
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-80">
                      {a.month ? `${a.month} ` : ""}
                      {a.year}
                    </span>
                    <span className="font-serif text-lg leading-tight">{a.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* the hang tag */}
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-6">
          <article
            id="archive-record"
            role="tabpanel"
            aria-live="polite"
            key={s.title}
            className="record-in relative bg-[#f6efe0] p-6 pl-14 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.4)] md:col-span-7 md:p-10 md:pl-20"
            style={{ clipPath: "polygon(2.25rem 0, 100% 0, 100% 100%, 2.25rem 100%, 0 50%)" }}
          >
            <span aria-hidden className="absolute left-5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-ink/60 bg-[#e7dcc4] md:left-7" />
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
              <span className="text-[#b3361a]">{fabric[s.kind].name}</span>
              <span className="text-ink/50">
                {String(i + 1).padStart(2, "0")} / {String(archive.length).padStart(2, "0")}
              </span>
            </div>
            <p className="mt-6 font-mono text-sm text-ink/60">
              {s.month ? `${s.month} ` : ""}
              {s.year} · {s.where}
            </p>
            <h3 className="mt-2 font-serif text-[clamp(2.25rem,5vw,4rem)] leading-[0.98]">{s.title}</h3>
            <p className="mt-4 max-w-lg text-lg leading-snug text-ink/70">{s.text}</p>
            <div className="mt-8 flex gap-3">
              <button type="button" onClick={() => go(-1)} disabled={i === 0} aria-label="Earlier entry" className="grid h-10 w-10 place-items-center border border-ink transition-colors hover:bg-ink hover:text-[#f6efe0] disabled:opacity-25 disabled:hover:bg-transparent disabled:hover:text-ink">
                <ArrowLeft size={16} strokeWidth={1.5} />
              </button>
              <button type="button" onClick={() => go(1)} disabled={i === archive.length - 1} aria-label="Later entry" className="grid h-10 w-10 place-items-center border border-ink transition-colors hover:bg-ink hover:text-[#f6efe0] disabled:opacity-25 disabled:hover:bg-transparent disabled:hover:text-ink">
                <ArrowRight size={16} strokeWidth={1.5} />
              </button>
            </div>
          </article>

          <ol className="md:col-span-4 md:col-start-9" aria-label="All entries">
            {archive.map((a, idx) => (
              <li key={a.title}>
                <button type="button" onClick={() => setI(idx)} className={`grid w-full grid-cols-[4.5rem_1fr] gap-3 border-t border-ink/20 py-2.5 text-left text-sm transition-colors ${idx === i ? "text-ink" : "text-ink/60 hover:text-ink"}`}>
                  <span className="font-mono text-[11px]">
                    {a.month ? `${a.month} ` : ""}
                    {a.year}
                  </span>
                  <span className={idx === i ? "font-medium" : ""}>{a.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
