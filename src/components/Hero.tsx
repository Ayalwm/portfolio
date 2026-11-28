import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import LocalTime from "./LocalTime";

const lines = [
  { text: "Software engineer", className: "" },
  { text: "Product builder", className: "italic md:pl-[7%] lg:pl-[14%]" },
  { text: "Always exploring", className: "md:pl-[4%]" },
];

function WorkBadge() {
  return (
    <Link
      href="/work"
      aria-label="See selected work"
      className="group relative grid h-28 w-28 shrink-0 place-items-center rounded-full md:h-36 md:w-36"
    >
      <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-ink font-mono text-[7.6px] uppercase tracking-[0.32em]">
          <textPath href="#badge-circle">Selected work · 2024 — 2026 · </textPath>
        </text>
      </svg>
      <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-ivory transition-transform duration-500 ease-out group-hover:scale-110 md:h-14 md:w-14">
        <ArrowUpRight size={18} strokeWidth={1.5} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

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
          <span className="block font-serif text-[clamp(3.1rem,11.5vw,11.5rem)] uppercase leading-[0.86] tracking-[-0.02em] md:whitespace-nowrap md:text-[clamp(3.1rem,10.4vw,11.5rem)]">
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

        <div className="mt-auto grid grid-cols-1 gap-10 pt-14 md:grid-cols-12 md:items-end md:gap-6">
          <p
            className="fade-in font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-muted md:col-span-4"
            style={{ ["--delay" as string]: "700ms" }}
          >
            Hi, I&apos;m Ayal —<br />
            Full-stack &amp; Flutter developer<br />
            in Bahir Dar, Ethiopia.
          </p>

          <div className="fade-in md:col-span-5 md:col-start-5" style={{ ["--delay" as string]: "850ms" }}>
            <p className="max-w-md text-lg leading-snug md:text-xl">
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

          <div className="fade-in hidden justify-end md:col-span-3 md:col-start-10 md:flex" style={{ ["--delay" as string]: "1000ms" }}>
            <WorkBadge />
          </div>
        </div>
      </div>
    </section>
  );
}
