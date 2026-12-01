"use client";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { archive } from "@/content/site";

const kindColor: Record<string, string> = { study: "#173a2b", work: "#061e3f", build: "#c2410c", company: "#e0a54a" };
const kindLabel: Record<string, string> = { study: "Study", work: "Work", build: "Built", company: "Company" };

/** The journey as an evolving record: step through it, or pick any entry. */
export default function Archive() {
  const [i, setI] = useState(archive.length - 1);
  const s = archive[i];
  const go = (d: number) => setI((v) => Math.min(archive.length - 1, Math.max(0, v + d)));

  return (
    <section id="archive" aria-labelledby="archive-title" className="relative overflow-hidden bg-paper text-ink">
      {/* the big year, behind everything */}
      <p aria-hidden className="pointer-events-none absolute -bottom-[0.18em] right-[-0.04em] select-none font-serif text-[clamp(10rem,34vw,32rem)] leading-none text-ink/[0.06] transition-all duration-700">
        {s.year}
      </p>

      <div className="relative mx-auto max-w-frame px-5 py-24 md:px-10 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="archive-title" className="font-serif text-[clamp(3rem,8vw,7rem)] uppercase leading-[0.85] tracking-[-0.03em]">
            Archive
          </h2>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">02 · An evolving record · use ← → or pick an entry</p>
        </div>

        {/* axis */}
        <div className="relative mt-16" role="tablist" aria-label="Journey entries" onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
        }}>
          <div aria-hidden className="absolute inset-x-0 top-[0.4rem] h-px bg-ink/25" />
          <div aria-hidden className="absolute left-0 top-[0.4rem] h-px bg-accent transition-all duration-700" style={{ width: `${(i / (archive.length - 1)) * 100}%` }} />
          <ol className="relative flex justify-between">
            {archive.map((a, idx) => (
              <li key={a.title}>
                <button
                  role="tab"
                  aria-selected={idx === i}
                  aria-controls="archive-record"
                  tabIndex={idx === i ? 0 : -1}
                  onClick={() => setI(idx)}
                  className="group flex flex-col items-center gap-3"
                >
                  <span
                    className={`h-3.5 w-3.5 rounded-full border-2 transition-transform duration-300 ${idx === i ? "scale-125" : "group-hover:scale-110"}`}
                    style={{ borderColor: kindColor[a.kind], background: idx <= i ? kindColor[a.kind] : "transparent" }}
                  />
                  <span className={`hidden font-mono text-[10px] uppercase tracking-[0.14em] sm:block ${idx === i ? "text-ink" : "text-muted"}`}>
                    {a.month ? `${a.month} ` : ""}
                    {a.year}
                  </span>
                  <span className="sr-only">{a.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        {/* the record card */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-6">
          <article
            id="archive-record"
            role="tabpanel"
            aria-live="polite"
            key={s.title}
            className="record-in relative bg-ivory p-6 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] md:col-span-7 md:p-10"
          >
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ background: kindColor[s.kind] }} aria-hidden />
                {kindLabel[s.kind]}
              </span>
              <span className="text-muted">
                Entry {String(i + 1).padStart(2, "0")} / {String(archive.length).padStart(2, "0")}
              </span>
            </div>
            <p className="mt-8 font-mono text-sm text-muted">
              {s.month ? `${s.month} ` : ""}
              {s.year} · {s.where}
            </p>
            <h3 className="mt-3 font-serif text-[clamp(2.25rem,5vw,4rem)] leading-[0.98]">{s.title}</h3>
            <p className="mt-5 max-w-lg text-lg leading-snug text-muted">{s.text}</p>
            <div className="mt-10 flex gap-3">
              <button type="button" onClick={() => go(-1)} disabled={i === 0} aria-label="Earlier entry" className="grid h-10 w-10 place-items-center border border-ink transition-colors hover:bg-ink hover:text-ivory disabled:opacity-25 disabled:hover:bg-transparent disabled:hover:text-ink">
                <ArrowLeft size={16} strokeWidth={1.5} />
              </button>
              <button type="button" onClick={() => go(1)} disabled={i === archive.length - 1} aria-label="Later entry" className="grid h-10 w-10 place-items-center border border-ink transition-colors hover:bg-ink hover:text-ivory disabled:opacity-25 disabled:hover:bg-transparent disabled:hover:text-ink">
                <ArrowRight size={16} strokeWidth={1.5} />
              </button>
            </div>
          </article>

          {/* the whole record, always readable */}
          <ol className="md:col-span-4 md:col-start-9" aria-label="All entries">
            {archive.map((a, idx) => (
              <li key={a.title}>
                <button
                  type="button"
                  onClick={() => setI(idx)}
                  className={`grid w-full grid-cols-[4.5rem_1fr] gap-3 border-t border-ink/15 py-2.5 text-left text-sm transition-colors ${idx === i ? "text-ink" : "text-muted hover:text-ink"}`}
                >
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
