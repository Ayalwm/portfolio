"use client";
import Image from "next/image";
import { useState } from "react";
import { workspace } from "@/content/site";

/** Pick an object on the desk; the phone shows the real screen behind it. */
export default function TailorsWorkspace() {
  const [active, setActive] = useState(0);
  const item = workspace[active];

  return (
    <section aria-labelledby="workspace-title" className="relative overflow-hidden bg-[#efe6d2] text-ink">
      {/* faint cutting-mat grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(23,58,43,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(23,58,43,0.18) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="relative mx-auto max-w-frame px-5 py-24 md:px-10 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="workspace-title" className="font-serif text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] tracking-[-0.02em]">
            The workspace
          </h2>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Pick something on the desk · real screens, sample data</p>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-6">
          {/* Desk objects */}
          <div role="tablist" aria-label="Tailors features" aria-orientation="vertical" className="flex gap-3 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0">
            {workspace.map((w, i) => (
              <button
                key={w.id}
                role="tab"
                id={`ws-tab-${w.id}`}
                aria-selected={active === i}
                aria-controls="ws-panel"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className={`group relative shrink-0 border px-4 py-3 text-left transition-all duration-500 ease-out lg:shrink ${
                  active === i ? "border-forest bg-forest text-[#efe6d2] lg:translate-x-4" : "border-ink/20 bg-[#f6f0e2] hover:border-forest lg:hover:translate-x-2"
                } ${i % 2 ? "lg:rotate-[0.6deg]" : "lg:-rotate-[0.6deg]"}`}
              >
                {/* ticket punch hole */}
                <span aria-hidden className={`absolute right-3 top-3 h-2 w-2 rounded-full border ${active === i ? "border-[#efe6d2]/60" : "border-ink/30"}`} />
                <span className="block font-mono text-[9px] uppercase tracking-[0.2em] opacity-60">{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-1 block whitespace-nowrap font-serif text-2xl leading-tight">{w.label}</span>
              </button>
            ))}
          </div>

          {/* Phone */}
          <div className="flex justify-center lg:col-span-4">
            <div className="w-[min(70vw,18rem)] rounded-[2.2rem] bg-ink p-2.5 shadow-[0_50px_90px_-30px_rgba(0,0,0,0.5)]">
              <div className="relative aspect-[9/16] overflow-hidden rounded-[1.75rem] bg-white">
                {workspace.map((w, i) => (
                  <Image
                    key={w.id}
                    src={w.screen}
                    alt={i === active ? `Tailors app: ${w.label}` : ""}
                    aria-hidden={i !== active}
                    fill
                    sizes="288px"
                    priority={i === 0}
                    className={`object-cover object-top transition-[opacity,transform] duration-500 ease-out ${i === active ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Capability */}
          <div id="ws-panel" role="tabpanel" aria-labelledby={`ws-tab-${item.id}`} aria-live="polite" className="lg:col-span-3 lg:col-start-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-forest">{item.label}</p>
            <p className="mt-4 font-serif text-3xl leading-[1.08] md:text-4xl">{item.capability}</p>
            <div className="mt-8 flex gap-1.5" aria-hidden>
              {workspace.map((w, i) => (
                <span key={w.id} className={`h-1 transition-all duration-500 ${i === active ? "w-8 bg-accent" : "w-2 bg-ink/25"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
