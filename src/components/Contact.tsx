import { ArrowUpRight, Download } from "lucide-react";
import { site } from "@/content/site";
import CopyEmail from "./CopyEmail";

const elsewhere = [
  { label: "LinkedIn", href: site.links.linkedin },
  { label: "GitHub", href: site.links.github },
];

export default function Contact() {
  return (
    <section aria-labelledby="contact-title" className="relative min-h-[100svh] overflow-hidden bg-[#121110] text-[#efe6d2]">
      <div className="mx-auto flex min-h-[100svh] max-w-frame flex-col justify-center px-5 pb-16 pt-32 md:px-10">
        <p className="fade-in font-mono text-[10px] uppercase tracking-[0.2em] text-[#efe6d2]/50">06 · Contact</p>
        <h1 id="contact-title" className="line-mask mt-6 font-serif text-[clamp(3rem,10vw,9.5rem)] uppercase leading-[0.86] tracking-[-0.02em]">
          <span>
            Have something
            <br />
            <em className="normal-case">interesting</em> in mind<span className="text-accent">?</span>
          </span>
        </h1>

        <a
          href={`mailto:${site.email}`}
          className="fade-in group mt-14 flex items-center justify-between gap-4 border-b border-[#efe6d2]/40 pb-4 font-serif text-[clamp(1.6rem,4.6vw,4rem)] leading-tight md:mt-20"
          style={{ ["--delay" as string]: "300ms" }}
        >
          <span className="break-all transition-colors group-hover:text-accent">{site.email}</span>
          <ArrowUpRight className="h-8 w-8 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 md:h-12 md:w-12" strokeWidth={1} />
        </a>

        <div className="fade-in mt-8 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ ["--delay" as string]: "400ms" }}>
          <CopyEmail email={site.email} className="border-[#efe6d2]/40 hover:border-[#efe6d2]" />
          <a href={site.cv} download className="inline-flex items-center gap-2 bg-[#efe6d2] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:bg-accent hover:text-[#efe6d2]">
            <Download size={14} strokeWidth={1.5} /> CV
          </a>
          {elsewhere.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="link-draw inline-flex items-center gap-1.5 pb-0.5 text-sm">
              {l.label} <ArrowUpRight size={14} strokeWidth={1.5} />
            </a>
          ))}
        </div>
        <p className="fade-in mt-16 font-mono text-[10px] uppercase tracking-[0.2em] text-[#efe6d2]/40" style={{ ["--delay" as string]: "500ms" }}>
          Bahir Dar, Ethiopia · UTC+3
        </p>
      </div>
    </section>
  );
}
