"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { workList, type WorkItem } from "@/content/site";

const dot: Record<WorkItem["tone"], string> = {
  live: "bg-forest",
  progress: "bg-accent",
  past: "bg-muted",
};

const previewSize: Record<WorkItem["preview"]["shape"], string> = {
  phone: "w-40",
  icon: "w-36",
  wide: "w-80",
};

/**
 * Projects as a plain list. On desktop, hovering a row floats its real
 * screenshot next to the cursor. `detailed` adds stack/role and lets
 * projects without their own page open in place.
 */
export default function ProjectList({ detailed = false }: { detailed?: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  // Opening /work#storewise (etc.) expands that row.
  useEffect(() => {
    if (!detailed) return;
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      const d = el?.querySelector("details");
      if (d) d.open = true;
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, [detailed]);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !wrap.current || !preview.current) return;
    const r = wrap.current.getBoundingClientRect();
    preview.current.style.transform = `translate3d(${e.clientX - r.left + 24}px, ${e.clientY - r.top}px, 0)`;
  };

  return (
    <div ref={wrap} className="relative" onPointerMove={onMove} onPointerLeave={() => setHovered(null)}>
      <div ref={preview} aria-hidden className="pointer-events-none absolute left-0 top-0 z-20 hidden lg:block">
        {workList.map((p) => (
          <div
            key={p.id}
            className={`absolute left-0 top-0 -translate-y-1/2 transition-[opacity,transform] duration-300 ease-out ${previewSize[p.preview.shape]} ${
              hovered === p.id ? "scale-100 opacity-100" : "scale-90 opacity-0"
            }`}
          >
            <div
              className={`overflow-hidden bg-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.4)] ${
                p.preview.shape === "phone" ? "rounded-[1.4rem] border-[5px] border-ink" : p.preview.shape === "icon" ? "rounded-[22%]" : "border border-ink/10"
              }`}
            >
              <Image src={p.preview.src} alt="" width={720} height={p.preview.shape === "phone" ? 1280 : 720} sizes="320px" className="w-full" />
            </div>
          </div>
        ))}
      </div>

      <ul className="border-b border-ink">
        {workList.map((p, i) => {
          const row = (
            <>
              <span className="font-mono text-[11px] text-muted md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-serif text-[clamp(1.9rem,4.4vw,3.6rem)] leading-none transition-[transform,color] duration-500 ease-out group-hover:translate-x-2 group-hover:text-accent md:col-span-4">
                {p.name}
              </span>
              <span className="col-start-2 text-base text-muted md:col-span-4 md:col-start-auto">{p.line}</span>
              <span className="col-start-2 flex items-center gap-2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.16em] text-muted md:col-span-3 md:col-start-auto md:justify-end">
                <span className={`h-1.5 w-1.5 rounded-full ${dot[p.tone]}`} aria-hidden />
                {p.status} · {p.year}
              </span>
            </>
          );
          const rowClass = "group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 gap-y-1.5 py-6 md:grid-cols-12 md:gap-x-6 md:py-8";

          return (
            <li key={p.id} id={detailed ? p.id : undefined} className="border-t border-ink" onPointerEnter={() => setHovered(p.id)}>
              {p.href ? (
                <Link href={p.href} className={rowClass} onFocus={() => setHovered(p.id)} onBlur={() => setHovered(null)}>
                  {row}
                </Link>
              ) : detailed && p.details ? (
                <details className="group/d">
                  <summary className={`${rowClass} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>{row}</summary>
                  <div className="grid grid-cols-[2.5rem_1fr] gap-x-4 pb-8 md:grid-cols-12 md:gap-x-6">
                    <div className="col-start-2 md:col-span-5 md:col-start-2">
                      <Image src={p.preview.src} alt={`${p.name} screenshot`} width={1200} height={700} sizes="(min-width: 768px) 40vw, 90vw" className="w-full border border-ink/10" />
                    </div>
                    <div className="col-start-2 mt-5 md:col-span-5 md:col-start-8 md:mt-0">
                      <p className="text-lg leading-relaxed">{p.details.text}</p>
                      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                        {p.role} · {p.stack}
                      </p>
                      {p.details.link && (
                        <a href={p.details.link.href} target="_blank" rel="noopener noreferrer" className="link-draw mt-4 inline-flex items-center gap-1.5 pb-0.5 text-sm">
                          {p.details.link.label} <ArrowUpRight size={14} strokeWidth={1.5} />
                        </a>
                      )}
                    </div>
                  </div>
                </details>
              ) : (
                <Link href={`/work#${p.id}`} className={rowClass} onFocus={() => setHovered(p.id)} onBlur={() => setHovered(null)}>
                  {row}
                </Link>
              )}
              {detailed && p.href && (
                <p className="-mt-4 pb-6 pl-[3.5rem] font-mono text-[10px] uppercase tracking-[0.16em] text-muted md:pl-[calc(100%/12+1.5rem)]">
                  {p.role} · {p.stack}
                </p>
              )}
            </li>
          );
        })}
      </ul>
      {detailed && (
        <p className="mt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          <Plus size={12} strokeWidth={1.5} /> Rows without their own page open in place
        </p>
      )}
    </div>
  );
}
