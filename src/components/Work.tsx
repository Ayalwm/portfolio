import { ArrowUpRight } from "lucide-react";
import { projects, type StoryProject } from "@/content/site";
import SectionLabel from "./SectionLabel";
import TailorsCase from "./TailorsCase";
import WorkVisual from "./WorkVisuals";

const toneDot: Record<StoryProject["status"]["tone"], string> = {
  live: "bg-forest",
  progress: "bg-accent pulse-dot relative",
  past: "bg-muted",
};

const storyCols: Record<number, string> = {
  3: "md:grid-cols-3",
  4: "md:grid-cols-2 xl:grid-cols-4",
};

function StoryEntry({ project, flip }: { project: StoryProject; flip: boolean }) {
  return (
    <article id={project.id} aria-labelledby={`${project.id}-title`} className="group border-t border-ink pt-6 md:pt-8">
      <div className="reveal flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        <span className="flex items-baseline gap-4">
          <span className="text-accent">{project.index}</span>
          {project.kicker}
        </span>
        <span className="inline-flex items-center gap-2 text-ink">
          <span className={`h-1.5 w-1.5 rounded-full ${toneDot[project.status.tone]}`} aria-hidden />
          {project.status.label}
        </span>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
        <div className={`reveal lg:col-span-5 ${flip ? "lg:order-2 lg:col-start-8" : ""}`}>
          <h3 id={`${project.id}-title`} className="font-serif text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.9] tracking-[-0.02em]">
            {project.name}
          </h3>
          <p className="mt-6 max-w-md text-lg leading-snug md:text-xl">{project.summary}</p>
          <dl className="mt-8 max-w-md border-b border-line">
            {project.meta.map((m) => (
              <div key={m.label} className="grid grid-cols-[7.5rem_1fr] gap-4 border-t border-line py-3 text-sm">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
          {project.links && (
            <ul className="mt-6 flex flex-wrap gap-6 text-sm">
              {project.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="link-draw inline-flex items-center gap-1.5 pb-0.5">
                    {l.label} <ArrowUpRight size={14} strokeWidth={1.5} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className={`reveal lg:col-span-7 ${flip ? "lg:order-1 lg:col-start-1" : ""}`} style={{ ["--delay" as string]: "120ms" }}>
          <WorkVisual project={project} />
        </div>
      </div>

      <div className={`mt-12 grid grid-cols-1 gap-x-8 gap-y-8 md:mt-16 ${storyCols[project.story.length] ?? "md:grid-cols-3"}`}>
        {project.story.map((s, i) => (
          <section key={s.label} className="reveal border-t border-line pt-4" style={{ ["--delay" as string]: `${i * 80}ms` }}>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{s.label}</h4>
            <p className="mt-3 text-[15px] leading-relaxed">{s.text}</p>
          </section>
        ))}
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title">
      <div className="mx-auto max-w-frame px-5 pb-14 pt-24 md:px-10 md:pb-20 md:pt-36">
        <div className="reveal grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <SectionLabel index="01">Selected work</SectionLabel>
            <h2 id="work-title" className="mt-6 font-serif text-[clamp(2.75rem,7vw,6rem)] leading-[0.92] tracking-[-0.02em]">
              Things I&apos;ve built <em className="text-accent">for real use</em>.
            </h2>
          </div>
          <p className="max-w-sm self-end text-[15px] leading-relaxed text-muted md:col-span-4 md:col-start-9">
            A product in daily use, one still being built, the company behind both, a year with a remote team, and
            the university project where it all started.
          </p>
        </div>
      </div>

      <TailorsCase />

      <div className="mx-auto max-w-frame space-y-24 px-5 py-24 md:space-y-36 md:px-10 md:py-36">
        {projects.map((p, i) => (
          <StoryEntry key={p.id} project={p} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
