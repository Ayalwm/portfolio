import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import LocalTime from "./LocalTime";

const lines = [
  { text: "Software engineer", className: "" },
  { text: "Product builder", className: "italic md:pl-[7%] lg:pl-[14%]" },
  { text: "Always exploring", className: "md:pl-[4%]" },
];

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* Column guides: the grid the whole site is set on */}
      <div aria-hidden className="pointer-events-none absolute inset-0 mx-auto hidden max-w-frame grid-cols-12 px-10 md:grid">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="fade-in border-l border-line/50 last:border-r" style={{ ["--delay" as string]: `${i * 40}ms` }} />
        ))}
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-frame flex-col px-5 pb-8 pt-24 md:px-10 md:pb-12 md:pt-32">
        <div className="fade-in flex items-start justify-between gap-6 font-mono text-[11px] uppercase tracking-[0.16em] text-muted" style={{ ["--delay" as string]: "200ms" }}>
          <p>Portfolio — 2026</p>
          <p className="text-right">
            Bahir Dar, ET · <LocalTime />
          </p>
        </div>

        <h1 id="hero-title" className="mt-[10vh] md:mt-[7vh]">
          <span
            className="fade-in mb-5 block font-mono text-xs uppercase tracking-[0.2em] text-ink md:mb-7 md:text-sm"
            style={{ ["--delay" as string]: "100ms" }}
          >
            {site.name}
          </span>
          <span className="block whitespace-nowrap font-serif text-[9.4vw] uppercase leading-[0.88] tracking-[-0.02em] md:text-[clamp(3.1rem,10.4vw,11.5rem)] md:leading-[0.86]">
          {lines.map((line, i) => (
            <span key={line.text} className={`line-mask ${line.className}`}>
              <span style={{ ["--delay" as string]: `${150 + i * 120}ms` }}>
                {line.text}
                <span className="text-accent">.</span>
              </span>
            </span>
          ))}
          </span>
        </h1>

        <div className="mt-auto grid grid-cols-1 gap-12 pt-14 md:grid-cols-12 md:items-end md:gap-6">
          <div className="fade-in md:col-span-6" style={{ ["--delay" as string]: "700ms" }}>
            <p className="max-w-lg text-lg leading-snug md:text-xl">
              I&apos;m interested in the space between an interesting idea and something that actually works. I
              design and build software, explore new possibilities, and turn practical problems into products.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
              <Link href="/work" className="link-draw inline-flex items-center gap-2 pb-0.5 font-medium">
                See selected work <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
              <Link href="/contact" className="link-draw inline-flex items-center gap-2 pb-0.5 text-muted hover:text-ink">
                Get in touch <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
              <a href={site.cv} download className="link-draw inline-flex items-center gap-2 pb-0.5 text-muted hover:text-ink">
                CV <span className="font-mono text-[10px]">PDF</span>
              </a>
            </div>
          </div>

          <div className="fade-in md:col-span-4 md:col-start-9" style={{ ["--delay" as string]: "850ms" }}>
            <dl className="border-t border-ink text-sm">
            {[
              ["Now", "Co-founder, Finot Technologies"],
              ["Building", "Tailors · Finot Verify"],
              ["Based in", "Bahir Dar, Ethiopia"],
              ["Work", "Full-stack web & Flutter"],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6rem_1fr] gap-4 border-b border-line py-2.5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
            </dl>
            <p className="flex items-center gap-2 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              <span className="pulse-dot relative h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
              {site.availability}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
