"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { systemMap } from "@/content/site";

/**
 * The work as a readable tree (not a hairball): select a node to light its
 * path from the root and see what it is and where to go next.
 */
export default function SystemMap() {
  const [active, setActive] = useState("product");
  const byId = useMemo(() => Object.fromEntries(systemMap.map((n) => [n.id, n])), []);

  const path = useMemo(() => {
    const ids = new Set<string>();
    let cur: string | undefined = active;
    while (cur) {
      ids.add(cur);
      cur = byId[cur]?.parent;
    }
    return ids;
  }, [active, byId]);

  const root = systemMap.find((n) => !n.parent)!;
  const children = (id: string) => systemMap.filter((n) => n.parent === id);
  const node = byId[active];

  const NodeButton = ({ id, depth }: { id: string; depth: number }) => {
    const n = byId[id];
    const on = path.has(id);
    const sel = active === id;
    return (
      <button
        type="button"
        onClick={() => setActive(id)}
        onMouseEnter={() => setActive(id)}
        aria-pressed={sel}
        className={`group relative flex items-baseline gap-3 py-1.5 text-left transition-colors duration-300 ${on ? "text-ink" : "text-muted hover:text-ink"}`}
      >
        <span
          className={`relative top-[-0.15em] h-2.5 w-2.5 shrink-0 rounded-full border transition-colors duration-300 ${
            sel ? "border-accent bg-accent" : on ? "border-ink bg-ink" : "border-ink/40 bg-ivory"
          }`}
          aria-hidden
        />
        <span className={`font-serif leading-tight ${depth === 0 ? "text-5xl md:text-6xl" : depth === 1 ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"} ${sel ? "italic" : ""}`}>
          {n.label}
        </span>
      </button>
    );
  };

  const Branch = ({ id, depth }: { id: string; depth: number }) => {
    const kids = children(id);
    return (
      <li className="relative">
        <NodeButton id={id} depth={depth} />
        {kids.length > 0 && (
          <ul className="relative ml-[4.5px] space-y-1 border-l pl-7 md:pl-10" style={{ borderColor: "rgb(var(--ink) / 0.18)" }}>
            {kids.map((k) => (
              <li key={k.id} className="relative">
                {/* elbow connector, highlighted when on the active path */}
                <span
                  aria-hidden
                  className={`absolute -left-7 top-[1.15rem] h-px w-6 transition-colors duration-300 md:-left-10 md:w-9 ${path.has(k.id) ? "bg-accent" : "bg-ink/20"}`}
                />
                <ul>
                  <Branch id={k.id} depth={depth + 1} />
                </ul>
              </li>
            ))}
          </ul>
        )}
      </li>
    );
  };

  return (
    <section id="system" aria-labelledby="system-title" className="bg-ivory text-ink">
      <div className="mx-auto grid max-w-frame grid-cols-1 gap-14 px-5 py-24 md:grid-cols-12 md:gap-6 md:px-10 md:py-32">
        <div className="md:col-span-7">
          <h2 id="system-title" className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            The system · select a node
          </h2>
          <ul className="mt-10">
            <Branch id={root.id} depth={0} />
          </ul>
        </div>

        <aside aria-live="polite" className="md:col-span-4 md:col-start-9 md:self-center">
          <div className="border-t border-ink pt-6 md:sticky md:top-32">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              {[...path].reverse().map((id) => byId[id].label).join(" / ")}
            </p>
            <p className="mt-6 font-serif text-4xl leading-[1.02] md:text-5xl">{node.label}</p>
            <p className="mt-5 text-lg leading-snug text-muted">{node.text}</p>
            {node.href && (
              <Link href={node.href} className="group mt-8 inline-flex items-center gap-2 bg-ink px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-accent">
                {node.cta} <ArrowUpRight size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
