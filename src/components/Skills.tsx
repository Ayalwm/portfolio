import { skills } from "@/content/site";
import SectionLabel from "./SectionLabel";

export default function Skills() {
  return (
    <section aria-labelledby="skills-title" className="mx-auto max-w-frame px-5 pb-24 md:px-10 md:pb-36">
      <div className="reveal grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="md:col-span-6">
          <SectionLabel index="03">Toolkit</SectionLabel>
          <h2 id="skills-title" className="mt-6 font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.02em]">
            What I build <em>with</em>.
          </h2>
        </div>
        <p className="max-w-sm self-end text-[15px] leading-relaxed text-muted md:col-span-4 md:col-start-9">
          Only what I&apos;ve used in the work on this page. Full-stack on the web, Flutter on mobile.
        </p>
      </div>

      <dl className="mt-12 border-b border-line md:mt-16">
        {skills.map((s, i) => (
          <div
            key={s.group}
            className="reveal group grid grid-cols-1 gap-2 border-t border-line py-5 md:grid-cols-12 md:items-baseline md:gap-6 md:py-6"
            style={{ ["--delay" as string]: `${i * 60}ms` }}
          >
            <dt className="flex items-baseline gap-4 md:col-span-4">
              <span className="font-mono text-[10px] text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-serif text-2xl md:text-3xl">{s.group}</span>
            </dt>
            <dd className="pl-8 text-[15px] leading-relaxed text-muted transition-colors duration-500 group-hover:text-ink md:col-span-8 md:pl-0 md:text-base">
              {s.items.join("  ·  ")}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
