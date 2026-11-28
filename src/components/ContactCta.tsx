import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";

/** Short closing call to action used at the end of pages. */
export default function ContactCta() {
  return (
    <section aria-labelledby="cta-title" className="border-t border-line">
      <div className="mx-auto grid max-w-frame grid-cols-1 gap-8 px-5 py-24 md:grid-cols-12 md:gap-6 md:px-10 md:py-32">
        <h2 id="cta-title" className="reveal font-serif text-[clamp(2.75rem,7vw,6.5rem)] uppercase leading-[0.88] tracking-[-0.02em] md:col-span-8">
          Have something <em className="normal-case">interesting</em> in mind<span className="text-accent">?</span>
        </h2>
        <div className="reveal self-end md:col-span-4" style={{ ["--delay" as string]: "120ms" }}>
          <p className="text-lg leading-snug text-muted">
            I&apos;m always interested in thoughtful ideas, meaningful collaborations and interesting problems worth solving.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 bg-ink px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-accent"
            >
              Get in touch <ArrowUpRight size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <a href={`mailto:${site.email}`} className="link-draw pb-0.5 text-sm">
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
