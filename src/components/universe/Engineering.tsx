"use client";
import { useState } from "react";
import { engineering } from "@/content/site";

const layers = [
  { name: "Flutter app", note: "Owner · sales · tailor", highlight: ["offline", "roles", "pilot"] },
  { name: "Local queue", note: "Temporary IDs · retries", highlight: ["offline", "idempotency"] },
  { name: "NestJS API", note: "JWT · role guards · rate limits", highlight: ["roles", "idempotency", "tenancy"] },
  { name: "PostgreSQL", note: "One organization per shop", highlight: ["tenancy"] },
];

/** The engineering behind Tailors: pick a decision, see where it lives. */
export default function Engineering() {
  const [active, setActive] = useState(engineering[1].id);
  const item = engineering.find((e) => e.id === active)!;

  return (
    <section aria-labelledby="eng-title" className="bg-[#121110] text-[#efe6d2]">
      <div className="mx-auto max-w-frame px-5 py-24 md:px-10 md:py-32">
        <h2 id="eng-title" className="font-serif text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] tracking-[-0.02em]">
          Under the floor
        </h2>
        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#efe6d2]/50">The engineering decisions</p>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-6">
          <div role="tablist" aria-label="Engineering decisions" className="flex flex-wrap gap-2 lg:col-span-3 lg:flex-col lg:gap-0">
            {engineering.map((e) => (
              <button
                key={e.id}
                role="tab"
                id={`eng-${e.id}`}
                aria-selected={active === e.id}
                aria-controls="eng-panel"
                onClick={() => setActive(e.id)}
                className={`border px-3 py-2 text-left font-serif text-xl transition-colors lg:border-0 lg:border-t lg:border-[#efe6d2]/15 lg:px-0 lg:py-4 lg:text-3xl ${
                  active === e.id ? "border-accent text-accent lg:italic" : "border-[#efe6d2]/20 text-[#efe6d2]/60 hover:text-[#efe6d2]"
                }`}
              >
                {e.title}
              </button>
            ))}
          </div>

          <div id="eng-panel" role="tabpanel" aria-labelledby={`eng-${item.id}`} className="lg:col-span-4 lg:col-start-5">
            <p className="text-xl leading-relaxed">{item.text}</p>
          </div>

          {/* where it lives in the stack */}
          <ol aria-label="Where it lives in the stack" className="lg:col-span-3 lg:col-start-10">
            {layers.map((l, i) => {
              const on = l.highlight.includes(active);
              return (
                <li key={l.name} className="relative">
                  <div className={`border px-4 py-3 transition-colors duration-500 ${on ? "border-accent bg-accent/10" : "border-[#efe6d2]/15"}`}>
                    <p className={`font-mono text-[11px] uppercase tracking-[0.16em] ${on ? "text-[#efe6d2]" : "text-[#efe6d2]/50"}`}>{l.name}</p>
                    <p className="mt-1 text-xs text-[#efe6d2]/50">{l.note}</p>
                  </div>
                  {i < layers.length - 1 && <span aria-hidden className="mx-auto block h-5 w-px bg-[#efe6d2]/20" />}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
