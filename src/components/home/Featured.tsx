import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { directory, featuredIds } from "@/content/site";
import ProjectCard from "../ProjectCard";
import SectionLabel from "../SectionLabel";

export default function Featured() {
  const featured = featuredIds.map((id) => directory.find((d) => d.id === id)!).filter(Boolean);
  const [lead, ...rest] = featured;
  return (
    <section aria-labelledby="featured-title" className="border-t border-line bg-paper/50">
      <div className="mx-auto max-w-frame px-5 py-24 md:px-10 md:py-32">
        <div className="reveal mb-14 flex flex-wrap items-end justify-between gap-6 md:mb-20">
          <div>
            <SectionLabel index="02">Featured work</SectionLabel>
            <h2 id="featured-title" className="mt-6 font-serif text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.92] tracking-[-0.02em]">
              Built <em className="text-accent">for real use</em>.
            </h2>
          </div>
          <Link href="/work" className="group inline-flex items-center gap-2 text-sm font-medium">
            <span className="link-draw pb-0.5">All work &amp; experiments</span>
            <ArrowUpRight size={15} strokeWidth={1.5} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <ProjectCard entry={lead} index={0} layout="row" headingLevel="h3" />
        <div className="mt-20 grid grid-cols-1 gap-16 md:mt-28 md:grid-cols-2 md:gap-10">
          {rest.map((entry, i) => (
            <ProjectCard key={entry.id} entry={entry} index={i + 1} layout="tile" headingLevel="h3" />
          ))}
        </div>
      </div>
    </section>
  );
}
