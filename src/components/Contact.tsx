import { ArrowUpRight, Download } from "lucide-react";
import { site } from "@/content/site";
import CopyEmail from "./CopyEmail";

function CareSymbols() {
  // wash 30°, do not bleach, iron low, dry clean — drawn as on a real care label
  return (
    <svg viewBox="0 0 200 36" className="h-7 w-auto" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M4 10 L8 30 L32 30 L36 10" />
        <path d="M4 10 Q10 14 14 10 Q20 6 24 10 Q30 14 36 10" />
        <text x="13" y="26" fontSize="9" fontFamily="monospace" fill="currentColor" stroke="none">30</text>
        <path d="M54 30 L68 6 L82 30 Z" />
        <path d="M58 8 L80 30 M80 8 L58 30" />
        <path d="M100 28 L134 28 L134 22 Q132 12 120 12 L108 12 Q100 16 100 28 Z" />
        <circle cx="117" cy="21" r="1.6" fill="currentColor" />
        <circle cx="166" cy="18" r="13" />
        <text x="161" y="22" fontSize="11" fontFamily="serif" fill="currentColor" stroke="none">P</text>
      </g>
    </svg>
  );
}

export default function Contact() {
  return (
    <section aria-labelledby="contact-title" className="relative min-h-[100svh] overflow-hidden bg-[#1b1a18] text-[#efe6d2]">
      {/* wool: a faint twill */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: "repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0 2px, transparent 2px 5px)" }} />
      <div className="relative mx-auto grid min-h-[100svh] max-w-frame grid-cols-1 items-center gap-14 px-5 pb-16 pt-32 md:px-10 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <p className="fade-in font-mono text-[10px] uppercase tracking-[0.2em] text-[#efe6d2]/50">06 · Contact</p>
          <h1 id="contact-title" className="line-mask mt-6 font-serif text-[clamp(3rem,8vw,7.5rem)] uppercase leading-[0.86] tracking-[-0.02em]">
            <span>
              Have something
              <br />
              <em className="normal-case">interesting</em> in mind<span className="text-[#c2410c]">?</span>
            </span>
          </h1>
          <p className="fade-in mt-8 max-w-sm text-lg leading-snug text-[#efe6d2]/70" style={{ ["--delay" as string]: "250ms" }}>
            Thoughtful ideas, meaningful collaborations and problems worth solving.
          </p>
        </div>

        {/* the woven label */}
        <div className="fade-in lg:col-span-5 lg:col-start-8" style={{ ["--delay" as string]: "300ms" }}>
          <div className="relative -rotate-1 bg-[#f3ead6] px-6 py-8 text-[#171614] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] md:px-10 md:py-10">
            <div aria-hidden className="pointer-events-none absolute inset-0 opacity-50" style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,0.05) 0 1px, transparent 1px 3px)" }} />
            {/* stitched folds */}
            <span aria-hidden className="absolute inset-x-3 top-3 border-t border-dashed border-[#b3361a]/70" />
            <span aria-hidden className="absolute inset-x-3 bottom-3 border-t border-dashed border-[#b3361a]/70" />

            <div className="relative text-center">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em]">Made in Bahir Dar, Ethiopia</p>
              <p className="mt-3 font-serif text-3xl leading-none md:text-4xl">{site.name}</p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#171614]/60">Software engineer · product builder</p>
              <div className="mt-5 flex justify-center text-[#171614]/80">
                <CareSymbols />
              </div>
              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.2em] text-[#171614]/50" title="A small hidden detail.">
                Handle with curiosity
              </p>
            </div>

            <div className="relative mt-8 border-t border-[#171614]/20 pt-6">
              <a href={`mailto:${site.email}`} className="group flex items-center justify-between gap-3 font-serif text-[clamp(1.4rem,3vw,2.25rem)] leading-tight">
                <span className="break-all transition-colors group-hover:text-[#b3361a]">{site.email}</span>
                <ArrowUpRight className="h-6 w-6 shrink-0" strokeWidth={1.25} />
              </a>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <CopyEmail email={site.email} className="border-[#171614]/40 hover:border-[#171614]" />
                <a href={site.cv} download className="inline-flex items-center gap-2 bg-[#171614] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#f3ead6] hover:bg-[#b3361a]">
                  <Download size={14} strokeWidth={1.5} /> CV
                </a>
                <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="link-draw inline-flex items-center gap-1 pb-0.5 text-sm">
                  LinkedIn <ArrowUpRight size={13} strokeWidth={1.5} />
                </a>
                <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="link-draw inline-flex items-center gap-1 pb-0.5 text-sm">
                  GitHub <ArrowUpRight size={13} strokeWidth={1.5} />
                </a>
              </div>
              <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-[#171614]/50">Bahir Dar · UTC+3</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
