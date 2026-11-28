"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { experiments, type Experiment } from "@/content/site";
import SectionLabel from "./SectionLabel";

const kindStyle: Record<Experiment["kind"], string> = {
  Prototype: "border-accent/50 text-accent",
  Learning: "border-ink/25 text-ink",
  Practice: "border-ink/15 text-muted",
};

function Kind({ kind }: { kind: Experiment["kind"] }) {
  return (
    <span className={`inline-block border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] ${kindStyle[kind]}`}>
      {kind}
    </span>
  );
}

export default function Experiments() {
  const preview = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  // The preview follows the pointer; transform only, so it stays cheap.
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = preview.current;
    if (!el || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    el.style.transform = `translate3d(${e.clientX - rect.left + 32}px, ${e.clientY - rect.top - 170}px, 0)`;
  };

  const current = hovered !== null ? experiments[hovered] : null;

  return (
    <section id="experiments" aria-labelledby="experiments-title" className="border-t border-line bg-paper/60">
      <div className="mx-auto max-w-frame px-5 py-24 md:px-10 md:py-36">
        <div className="reveal mb-12 grid grid-cols-1 gap-6 md:mb-20 md:grid-cols-12">
          <div className="md:col-span-7">
            <SectionLabel index="02">Experiments</SectionLabel>
            <h2 id="experiments-title" className="mt-6 font-serif text-[clamp(2.75rem,7vw,6rem)] leading-[0.92] tracking-[-0.02em]">
              Smaller builds, <em>side quests</em> &amp; practice.
            </h2>
          </div>
          <p className="max-w-sm self-end text-[15px] leading-relaxed text-muted md:col-span-4 md:col-start-9">
            Not products: this is where I try a stack, test an idea or practise until something sticks. Each one
            links to its code or a live demo.
          </p>
        </div>

        <div className="relative" onPointerMove={onMove} onPointerLeave={() => setHovered(null)}>
          <div
            ref={preview}
            aria-hidden
            className={`pointer-events-none absolute left-0 top-0 z-20 hidden w-64 transition-opacity duration-300 lg:block ${
              current?.image ? "opacity-100" : "opacity-0"
            }`}
          >
            {experiments.map((exp, i) =>
              exp.image ? (
                <div
                  key={exp.name}
                  className={`absolute inset-x-0 top-0 border border-ink/10 bg-ivory p-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.35)] transition-[opacity,transform] duration-500 ease-out ${
                    hovered === i ? "scale-100 opacity-100" : "scale-95 opacity-0"
                  }`}
                >
                  <Image src={exp.image} alt="" width={560} height={340} sizes="288px" className="aspect-[16/10] w-full object-cover object-top" />
                </div>
              ) : null,
            )}
          </div>

          <ul className="reveal border-b border-ink">
            {experiments.map((exp, i) => (
              <li key={exp.name} className="border-t border-ink/80">
                <a
                  href={exp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onPointerEnter={() => setHovered(i)}
                  onFocus={() => setHovered(i)}
                  onBlur={() => setHovered(null)}
                  className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-x-4 gap-y-1 py-5 md:grid-cols-12 md:gap-x-6 md:py-6"
                >
                  <span className="font-mono text-[11px] text-muted md:col-span-1">{exp.year}</span>
                  <span className="font-serif text-2xl leading-tight transition-transform duration-500 ease-out group-hover:translate-x-2 md:col-span-4 md:text-[2.1rem]">
                    {exp.name}
                  </span>
                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.5}
                    className="row-span-2 self-center text-muted transition-[color,transform] duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent md:order-last md:col-span-1 md:row-span-1 md:justify-self-end"
                  />
                  <span className="col-start-2 text-sm text-muted md:col-span-3 md:col-start-auto">{exp.note}</span>
                  <span className="col-start-2 md:order-first md:col-span-1 md:col-start-auto md:hidden">
                    <Kind kind={exp.kind} />
                  </span>
                  <span className="hidden md:col-span-1 md:block">
                    <Kind kind={exp.kind} />
                  </span>
                  <span className="col-start-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted md:col-span-2 md:col-start-auto md:text-right">
                    {exp.stack}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
