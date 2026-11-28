import { ArrowUpRight, Download } from "lucide-react";
import { site } from "@/content/site";
import CopyEmail from "./CopyEmail";
import SectionLabel from "./SectionLabel";

const elsewhere = [
  { label: "LinkedIn", href: site.links.linkedin },
  { label: "GitHub", href: site.links.github },
];

export default function Contact() {
  return (
    <section aria-labelledby="contact-title" className="mx-auto max-w-frame px-5 pb-24 pt-32 md:px-10 md:pb-36 md:pt-44">
      <SectionLabel index="01" className="fade-in">
        Contact
      </SectionLabel>

      <h1
        id="contact-title"
        className="line-mask mt-8 font-serif text-[clamp(3rem,10vw,10rem)] uppercase leading-[0.86] tracking-[-0.02em]"
      >
        <span>Have something
        <br />
        <em className="normal-case">interesting</em> in mind<span className="text-accent">?</span></span>
      </h1>

      <div className="mt-14 grid grid-cols-1 gap-12 md:mt-20 md:grid-cols-12 md:gap-6">
        <p className="reveal max-w-sm text-lg leading-snug md:col-span-4">
          I&apos;m always interested in thoughtful ideas, meaningful collaborations, and interesting problems worth
          solving.
        </p>

        <div className="reveal md:col-span-7 md:col-start-6" style={{ ["--delay" as string]: "120ms" }}>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Write to me</p>
          <a
            href={`mailto:${site.email}`}
            className="group mt-3 flex items-center justify-between gap-4 border-b border-ink pb-4 font-serif text-[clamp(1.6rem,4.2vw,3.75rem)] leading-tight"
          >
            <span className="break-all transition-colors group-hover:text-accent">{site.email}</span>
            <ArrowUpRight className="h-7 w-7 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 md:h-10 md:w-10" strokeWidth={1} />
          </a>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
            <CopyEmail email={site.email} />
            <a
              href={site.cv}
              download
              className="inline-flex items-center gap-2 bg-ink px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-accent"
            >
              <Download size={14} strokeWidth={1.5} /> Download CV <span className="sr-only">(PDF)</span>
            </a>
            {elsewhere.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="link-draw inline-flex items-center gap-1.5 pb-0.5 text-sm">
                {l.label} <ArrowUpRight size={14} strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
