import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { DirectoryEntry } from "@/content/site";
import WorkVisual from "./WorkVisuals";

const toneDot: Record<DirectoryEntry["tone"], string> = {
  live: "bg-forest",
  progress: "bg-accent pulse-dot relative",
  past: "bg-muted",
};

type Props = {
  entry: DirectoryEntry;
  index: number;
  /** "row" = wide editorial row (/work); "tile" = stacked card (home). */
  layout?: "row" | "tile";
  flip?: boolean;
  headingLevel?: "h2" | "h3";
  /** Show the stack/status table (the /work directory); off on the homepage. */
  showMeta?: boolean;
};

export default function ProjectCard({ entry, index, layout = "row", flip = false, headingLevel = "h2", showMeta = true }: Props) {
  const Heading = headingLevel;
  const num = String(index + 1).padStart(2, "0");

  const info = (
    <div className={layout === "row" ? `lg:col-span-5 ${flip ? "lg:order-1" : "lg:order-2"}` : "mt-6"}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        <span className="flex items-baseline gap-3">
          <span className="text-accent">{num}</span>
          {entry.category}
        </span>
        <span>{entry.year}</span>
      </div>
      <Heading
        className={`mt-4 font-serif leading-[0.92] tracking-[-0.02em] ${
          layout === "row" ? "text-[clamp(2.75rem,5.5vw,5rem)]" : "text-[clamp(2.25rem,3.6vw,3.25rem)]"
        }`}
      >
        <Link href={entry.href} className="transition-colors hover:text-accent">
          {entry.name}
        </Link>
      </Heading>
      <p className={`mt-4 max-w-md leading-snug ${layout === "row" ? "text-lg" : "text-base text-muted"}`}>{entry.description}</p>
      {showMeta && (
      <dl className="mt-6 max-w-md border-b border-line text-sm">
        <div className="grid grid-cols-[5.5rem_1fr] gap-4 border-t border-line py-2.5">
          <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Stack</dt>
          <dd>{entry.tech.join(", ")}</dd>
        </div>
        <div className="grid grid-cols-[5.5rem_1fr] gap-4 border-t border-line py-2.5">
          <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Status</dt>
          <dd className="inline-flex items-center gap-2">
            <span className={`h-1.5 w-1.5 rounded-full ${toneDot[entry.tone]}`} aria-hidden />
            {entry.status}
          </dd>
        </div>
      </dl>
      )}
      <Link href={entry.href} className="group/cta mt-6 inline-flex items-center gap-2 text-sm font-medium">
        <span className="link-draw pb-0.5">{entry.cta}</span>
        <span className="sr-only">: {entry.name}</span>
        <ArrowUpRight size={15} strokeWidth={1.5} className="transition-transform duration-500 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
      </Link>
    </div>
  );

  const visual = (
    <Link
      href={entry.href}
      tabIndex={-1}
      aria-hidden
      className={`block ${layout === "row" ? `lg:col-span-7 ${flip ? "lg:order-2" : "lg:order-1"}` : ""}`}
    >
      <WorkVisual visual={entry.visual} />
    </Link>
  );

  if (layout === "tile") {
    return (
      <article className="group reveal">
        {visual}
        {info}
      </article>
    );
  }

  return (
    <article className="group reveal grid grid-cols-1 gap-8 border-t border-ink pt-8 lg:grid-cols-12 lg:items-center lg:gap-10">
      {visual}
      {info}
    </article>
  );
}
