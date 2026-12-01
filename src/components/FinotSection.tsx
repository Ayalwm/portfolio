import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { finot } from "@/content/site";

/** Finot Technologies, told as part of my story on the About page (it's my company, not a project). */
export default function FinotSection() {
  return (
    <section aria-labelledby="finot-title" className="bg-navy text-white">
      <div className="mx-auto grid max-w-frame grid-cols-1 gap-12 px-5 py-24 md:grid-cols-12 md:gap-6 md:px-10 md:py-32">
        <div className="reveal md:col-span-5">
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
            <span className="h-px w-8 bg-[#e0a54a]" aria-hidden />
            The company
          </p>
          <h2 id="finot-title" className="mt-6 font-serif text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.9] tracking-[-0.02em]">
            {finot.name}
          </h2>
          <p className="mt-6 max-w-md text-lg leading-snug text-white/85">{finot.summary}</p>
          <dl className="mt-8 max-w-md border-b border-white/15 text-sm">
            {[
              ["Role", finot.role],
              ["Since", finot.since.replace("Since ", "")],
              ["Based in", finot.place],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-white/15 py-3">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/60">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <a href={finot.url} target="_blank" rel="noopener noreferrer" className="link-draw mt-6 inline-flex items-center gap-1.5 pb-0.5 text-sm">
            finot.tech <ArrowUpRight size={14} strokeWidth={1.5} />
          </a>
        </div>

        <div className="reveal md:col-span-6 md:col-start-7" style={{ ["--delay" as string]: "120ms" }}>
          <Image
            src="/work/finot-logo.webp"
            alt="Finot Technologies logo"
            width={640}
            height={640}
            sizes="(min-width: 768px) 20vw, 50vw"
            className="w-40 md:w-48"
          />
          <div className="mt-10 space-y-8">
            {finot.story.map((s) => (
              <div key={s.label} className="border-t border-white/15 pt-5">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#e0a54a]">{s.label}</h3>
                <p className="mt-3 text-[17px] leading-relaxed text-white/85">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
