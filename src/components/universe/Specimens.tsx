"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { experiments } from "@/content/site";

const tilt = [-2.5, 1.5, -1, 2.5, -2, 1, -1.5, 2];
const kindColor: Record<string, string> = { Prototype: "#c2410c", Learning: "#e0a54a", Practice: "#9b958a" };

/** Experiments as specimens on a board. Drag them around; click to open. */
export default function Specimens() {
  const [offsets, setOffsets] = useState<Record<string, { x: number; y: number }>>({});
  const [lifted, setLifted] = useState<string | null>(null);
  const drag = useRef<{ id: string; sx: number; sy: number; ox: number; oy: number; moved: boolean } | null>(null);

  const down = (id: string) => (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return; // touch scrolls normally
    const o = offsets[id] ?? { x: 0, y: 0 };
    drag.current = { id, sx: e.clientX, sy: e.clientY, ox: o.x, oy: o.y, moved: false };
    setLifted(id);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    if (Math.abs(dx) + Math.abs(dy) > 4) d.moved = true;
    setOffsets((s) => ({ ...s, [d.id]: { x: d.ox + dx, y: d.oy + dy } }));
  };
  const up = () => {
    setLifted(null);
    setTimeout(() => (drag.current = null), 0);
  };

  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {experiments.map((exp, i) => {
        const o = offsets[exp.name] ?? { x: 0, y: 0 };
        return (
          <li key={exp.name} style={{ zIndex: lifted === exp.name ? 30 : 1 }} className="relative">
            <a
              href={exp.href}
              target="_blank"
              rel="noopener noreferrer"
              draggable={false}
              onPointerDown={down(exp.name)}
              onPointerMove={move}
              onPointerUp={up}
              onClick={(e) => {
                if (drag.current?.moved) e.preventDefault();
              }}
              style={{
                transform: `translate(${o.x}px, ${o.y}px) rotate(${lifted === exp.name ? 0 : tilt[i % tilt.length]}deg) scale(${lifted === exp.name ? 1.04 : 1})`,
              }}
              className={`group block cursor-grab select-none bg-[#efe6d2] p-4 text-ink shadow-[0_20px_40px_-20px_rgba(0,0,0,0.7)] transition-[box-shadow] duration-300 active:cursor-grabbing ${
                lifted === exp.name ? "shadow-[0_40px_70px_-20px_rgba(0,0,0,0.8)]" : ""
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em]">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ background: kindColor[exp.kind] }} aria-hidden />
                  {exp.kind}
                </span>
                <span className="text-ink/50">
                  No. {String(i + 1).padStart(2, "0")} · {exp.year}
                </span>
              </div>
              <div className="relative mt-3 aspect-[4/3] overflow-hidden bg-[#121110]">
                {exp.image ? (
                  <Image src={exp.image} alt="" fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw" draggable={false} className="object-cover object-top opacity-90 grayscale transition-[filter,opacity] duration-500 group-hover:opacity-100 group-hover:grayscale-0" />
                ) : (
                  <span className="absolute inset-0 grid place-items-center p-4 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-[#efe6d2]/60">{exp.stack}</span>
                )}
              </div>
              <p className="mt-4 flex items-start justify-between gap-2 font-serif text-2xl leading-tight">
                {exp.name}
                <ArrowUpRight size={16} strokeWidth={1.5} className="mt-1.5 shrink-0 opacity-40 transition-opacity group-hover:opacity-100" />
              </p>
              <p className="mt-1 text-sm text-ink/60">{exp.note}</p>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
