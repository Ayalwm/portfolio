import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionLabel from "../SectionLabel";

export default function AboutPreview() {
  return (
    <section aria-labelledby="about-preview-title" className="mx-auto max-w-frame px-5 py-24 md:px-10 md:py-32">
      <SectionLabel index="03" className="reveal">
        About
      </SectionLabel>
      <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-6">
        <h2 id="about-preview-title" className="reveal max-w-[20ch] font-serif text-[clamp(2.25rem,5vw,4.5rem)] leading-[1] tracking-[-0.015em] md:col-span-8">
          Working software and software that fits the room are <em className="text-accent">not the same thing</em>.
        </h2>
        <div className="reveal self-end md:col-span-4" style={{ ["--delay" as string]: "120ms" }}>
          <p className="text-[17px] leading-relaxed text-muted">
            I learned that on a university project that is still in use, then on remote and local teams, and now
            building our own products at Finot Technologies.
          </p>
          <Link href="/about" className="group mt-6 inline-flex items-center gap-2 text-sm font-medium">
            <span className="link-draw pb-0.5">More about me, my experience and toolkit</span>
            <ArrowUpRight size={15} strokeWidth={1.5} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
