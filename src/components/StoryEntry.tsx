import { ArrowUpRight } from "lucide-react";
import type { StoryProject } from "@/content/site";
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

export function StoryEntry({ project, flip }: { project: StoryProject; flip: boolean }) {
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
          <WorkVisual visual={project.visual} />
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
