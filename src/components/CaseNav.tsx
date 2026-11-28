import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

type Item = { label: string; title: string; href: string };

/** Previous / next navigation at the end of a case study. */
export default function CaseNav({ prev, next }: { prev: Item; next: Item }) {
  return (
    <nav aria-label="More projects" className="border-t border-ink">
      <div className="mx-auto grid max-w-frame grid-cols-1 md:grid-cols-2">
        {[prev, next].map((item, i) => (
          <Link
            key={item.href}
            href={item.href}
            className={`group flex flex-col gap-3 px-5 py-10 transition-colors hover:bg-paper md:px-10 md:py-14 ${
              i === 1 ? "border-t border-line md:border-l md:border-t-0 md:text-right" : ""
            }`}
          >
            <span className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted ${i === 1 ? "md:justify-end" : ""}`}>
              {i === 0 && <ArrowLeft size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:-translate-x-1" />}
              {item.label}
              {i === 1 && <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-1" />}
            </span>
            <span className="font-serif text-4xl leading-none transition-colors group-hover:text-accent md:text-5xl">{item.title}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
