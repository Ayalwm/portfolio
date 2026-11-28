import { experience } from "@/content/site";
import SectionLabel from "./SectionLabel";

export default function Experience() {
  return (
    <section aria-labelledby="experience-title" className="mx-auto max-w-frame px-5 pb-24 md:px-10 md:pb-36">
      <div className="reveal grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionLabel index="02">Experience</SectionLabel>
          <h2 id="experience-title" className="mt-6 font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.02em]">
            Where I&apos;ve <em>worked</em>.
          </h2>
        </div>
      </div>

      <ol className="mt-12 border-b border-line md:mt-16">
        {experience.map((role, i) => (
          <li
            key={role.company}
            className="reveal grid grid-cols-1 gap-3 border-t border-ink py-8 md:grid-cols-12 md:gap-6 md:py-10"
            style={{ ["--delay" as string]: `${i * 80}ms` }}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted md:col-span-3 md:pt-2">{role.period}</p>
            <div className="md:col-span-4">
              <h3 className="font-serif text-3xl leading-tight md:text-4xl">{role.company}</h3>
              <p className="mt-1 text-[15px]">{role.title}</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{role.place}</p>
            </div>
            <ul className="mt-2 space-y-2.5 text-[15px] leading-relaxed text-muted md:col-span-5 md:mt-1">
              {role.points.map((p) => (
                <li key={p} className="grid grid-cols-[1rem_1fr]">
                  <span className="text-accent" aria-hidden>
                    —
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
