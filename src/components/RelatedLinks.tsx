import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Item = { href: string; label: string; note: string };

/** "Keep exploring" links to related pages. */
export default function RelatedLinks({ items }: { items: Item[] }) {
  return (
    <nav aria-label="Keep exploring" className="border-t border-line">
      <div className="mx-auto max-w-frame px-5 py-14 md:px-10 md:py-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Keep exploring</p>
        <ul className={`mt-6 grid grid-cols-1 gap-px bg-line ${items.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
          {items.map((item) => (
            <li key={item.href} className="bg-ivory">
              <Link href={item.href} className="group flex h-full items-start justify-between gap-6 py-5 pr-2 sm:px-6 sm:first:pl-0">
                <span>
                  <span className="block font-serif text-3xl leading-tight transition-colors group-hover:text-accent">{item.label}</span>
                  <span className="mt-1 block text-sm text-muted">{item.note}</span>
                </span>
                <ArrowUpRight size={18} strokeWidth={1.5} className="mt-2 shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
