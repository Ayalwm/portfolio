import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/content/site";
import SectionLabel from "./SectionLabel";
import WorkVisual from "./WorkVisuals";

function Meta({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-line py-3 text-sm">
      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function ProjectEntry({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <article id={project.id} aria-labelledby={`${project.id}-title`} className="group border-t border-ink pt-6 md:pt-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div className={`reveal lg:col-span-5 ${flip ? "lg:order-2 lg:col-start-8" : ""}`}>
          <div className="lg:sticky lg:top-28">
            <div className="flex items-baseline justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              <span>{project.kicker}</span>
              <span className="text-accent">{project.index}</span>
            </div>
            <h3 id={`${project.id}-title`} className="mt-6 font-serif text-[clamp(3rem,7vw,6.5rem)] leading-[0.9] tracking-[-0.02em]">
              {project.name}
            </h3>
            <p className="mt-6 max-w-md text-lg leading-snug md:text-xl">{project.summary}</p>
            <div className="mt-6 max-w-md space-y-3 text-[15px] leading-relaxed text-muted">
              {project.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <dl className="mt-8 max-w-md border-b border-line">
              <Meta label="Role">{project.role}</Meta>
              <Meta label="Stack">{project.stack.join(", ")}</Meta>
              <Meta label="Status">
                <span className="inline-flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 rounded-full ${project.status === "In development" ? "bg-accent" : "bg-forest"}`} aria-hidden />
                  {project.status}
                </span>
              </Meta>
              <Meta label="Year">{project.year}</Meta>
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
        </div>

        <div className={`reveal lg:col-span-7 ${flip ? "lg:order-1 lg:col-start-1" : ""}`} style={{ ["--delay" as string]: "120ms" }}>
          <WorkVisual project={project} />
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-frame px-5 py-24 md:px-10 md:py-36">
      <div className="reveal mb-14 grid grid-cols-1 gap-6 md:mb-24 md:grid-cols-12">
        <div className="md:col-span-7">
          <SectionLabel index="01">Selected work</SectionLabel>
          <h2 id="work-title" className="mt-6 font-serif text-[clamp(2.75rem,7vw,6rem)] leading-[0.92] tracking-[-0.02em]">
            Things I&apos;ve built <em className="text-accent">for real use</em>.
          </h2>
        </div>
        <p className="max-w-sm self-end text-[15px] leading-relaxed text-muted md:col-span-4 md:col-start-9">
          A product in daily use, one still being built, the company behind both, a year with a remote team on
          Storewise, and the university project where it all started.
        </p>
      </div>

      <div className="space-y-24 md:space-y-36">
        {projects.map((p, i) => (
          <ProjectEntry key={p.id} project={p} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
