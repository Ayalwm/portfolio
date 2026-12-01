import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

/** Back to all work + next project, at the end of a project page. */
export default function NextLink({ next }: { next: { href: string; title: string } }) {
  return (
    <nav aria-label="More work" className="border-t border-ink">
      <div className="mx-auto flex max-w-frame items-center justify-between gap-6 px-5 py-10 md:px-10 md:py-14">
        <Link href="/work" className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted hover:text-ink">
          <ArrowLeft size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:-translate-x-1" /> All work
        </Link>
        <Link href={next.href} className="group text-right">
          <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Next</span>
          <span className="inline-flex items-center gap-2 font-serif text-3xl leading-tight transition-colors group-hover:text-accent md:text-5xl">
            {next.title} <ArrowRight size={22} strokeWidth={1.25} className="transition-transform duration-500 group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    </nav>
  );
}
