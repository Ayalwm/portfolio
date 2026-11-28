import { curiosities } from "@/content/site";
import SectionLabel from "./SectionLabel";

export default function Curious() {
  return (
    <section aria-labelledby="curious-title" className="bg-ink text-ivory">
      <div className="mx-auto max-w-frame px-5 py-24 md:px-10 md:py-36">
        <div className="reveal grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ivory/50">
              <span className="text-accent">(06)</span>
              <span className="h-px w-8 bg-ivory/20" aria-hidden />
              <span>Beyond work</span>
            </p>
            <h2 id="curious-title" className="mt-6 font-serif text-[clamp(2.5rem,5.5vw,5rem)] uppercase leading-[0.92] tracking-[-0.01em]">
              Things I&apos;m <em className="normal-case text-accent">curious</em> about.
            </h2>
          </div>
        </div>

        <ol className="mt-14 md:mt-20">
          {curiosities.map((c, i) => (
            <li
              key={c.topic}
              className="reveal group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 border-t border-ivory/15 py-6 last:border-b md:grid-cols-12 md:gap-6 md:py-8"
              style={{ ["--delay" as string]: `${i * 70}ms` }}
            >
              <span className="font-mono text-[11px] text-ivory/40 md:col-span-1">0{i + 1}</span>
              <span className="font-serif text-3xl transition-[transform,color] duration-500 ease-out group-hover:translate-x-2 group-hover:text-accent md:col-span-5 md:text-5xl">
                {c.topic}
              </span>
              <span className="col-start-2 mt-2 text-[15px] text-ivory/60 md:col-span-5 md:col-start-8 md:mt-0">{c.line}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
