import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portrait } from "@/content/site";
import SectionLabel from "../SectionLabel";

export default function AboutPreview() {
  return (
    <section aria-labelledby="about-preview-title" className="mx-auto max-w-frame px-5 py-24 md:px-10 md:py-32">
      <div className="grid grid-cols-1 items-end gap-10 md:grid-cols-12 md:gap-6">
        <figure className="reveal md:col-span-4">
          <div className="overflow-hidden bg-paper">
            <Image
              src={portrait.src}
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
              sizes="(min-width: 768px) 30vw, 100vw"
              className="aspect-[4/5] w-full object-cover object-top transition-transform duration-[1.2s] ease-out hover:scale-[1.03]"
            />
          </div>
          <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Ayal · Bahir Dar</figcaption>
        </figure>

        <div className="reveal md:col-span-7 md:col-start-6" style={{ ["--delay" as string]: "120ms" }}>
          <SectionLabel>About</SectionLabel>
          <h2 id="about-preview-title" className="mt-6 font-serif text-[clamp(2.5rem,5.5vw,5rem)] leading-[0.95] tracking-[-0.02em]">
            Hi, I&apos;m Ayal.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed md:text-xl">
            A full-stack and Flutter developer in Bahir Dar, Ethiopia. I studied Software Engineering at Bahir Dar
            University, worked with a remote team in India and a startup at home, and now build our own products at
            Finot Technologies.
          </p>
          <Link href="/about" className="group mt-8 inline-flex items-center gap-2 text-sm font-medium">
            <span className="link-draw pb-0.5">My story, experience and toolkit</span>
            <ArrowUpRight size={15} strokeWidth={1.5} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
