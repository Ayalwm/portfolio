"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { madeToMeasure, notches, site } from "@/content/site";

// Where each notch sits on the pattern sheet (desktop). Mobile lays them out in a row.
const spots: Record<string, { x: string; y: string }> = {
  workshop: { x: "74%", y: "20%" },
  archive: { x: "88%", y: "40%" },
  lab: { x: "70%", y: "58%" },
  finot: { x: "86%", y: "74%" },
  person: { x: "62%", y: "86%" },
};

const THREAD = "#b3361a";

/**
 * Signature interaction: you hold a needle on a red thread that runs back to a spool.
 * Stitch it through a notch to see what that part of the work connects to.
 */
export default function PatternHero() {
  const router = useRouter();
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const notchRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [active, setActive] = useState<string | null>(null);
  const activeRef = useRef<string | null>(null);
  const lastPointer = useRef<string>("mouse");

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  // A note for the curious who open the console.
  useEffect(() => {
    console.info("%cMade to measure. Built by Ayalnesh Worku Belete in Bahir Dar — " + site.email, "font-family: Georgia, serif; font-size: 13px; color: #b3361a");
  }, []);

  useEffect(() => {
    const sec = section.current;
    const cv = canvas.current;
    if (!sec || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    const N = 34;
    const px = new Float32Array(N);
    const py = new Float32Array(N);
    const ox = new Float32Array(N);
    const oy = new Float32Array(N);
    let seg = 10;
    let spoolX = 0;
    let spoolY = 0;
    let restX = 0;
    let restY = 0;
    let tx = 0;
    let ty = 0;
    let holding = false;
    let t = 0;

    const layout = () => {
      const r = sec.getBoundingClientRect();
      w = r.width;
      h = r.height;
      const dpr = Math.min(window.devicePixelRatio, 2);
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const small = w < 768;
      spoolX = small ? w - 34 : w * 0.06;
      spoolY = small ? h * 0.18 : h * 0.86;
      restX = small ? w - 26 : w * 0.5;
      restY = small ? h * 0.62 : h * 0.62;
      const reach = Math.hypot(w, h) * (small ? 0.9 : 0.95);
      seg = reach / (N - 1);
      for (let i = 0; i < N; i++) {
        const f = i / (N - 1);
        px[i] = ox[i] = spoolX + (restX - spoolX) * f;
        py[i] = oy[i] = spoolY + (restY - spoolY) * f + Math.sin(f * Math.PI) * 40;
      }
      tx = restX;
      ty = restY;
    };
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(sec);

    const toLocal = (e: PointerEvent) => {
      const r = sec.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    const onMove = (e: PointerEvent) => {
      lastPointer.current = e.pointerType;
      if (e.pointerType !== "mouse") return;
      [tx, ty] = toLocal(e);
      holding = true;
    };
    const onDown = (e: PointerEvent) => {
      lastPointer.current = e.pointerType;
      [tx, ty] = toLocal(e);
      holding = true;
    };
    const onLeave = () => {
      holding = false;
    };
    sec.addEventListener("pointermove", onMove);
    sec.addEventListener("pointerdown", onDown);
    sec.addEventListener("pointerleave", onLeave);

    const notchCenters = () => {
      const r = sec.getBoundingClientRect();
      return notches.map((n) => {
        const el = notchRefs.current[n.id];
        if (!el) return { id: n.id, x: -1e5, y: -1e5 };
        const b = el.querySelector("[data-hole]")?.getBoundingClientRect() ?? el.getBoundingClientRect();
        return { id: n.id, x: b.left + b.width / 2 - r.left, y: b.top + b.height / 2 - r.top };
      });
    };

    const step = () => {
      t += 1 / 60;
      const endX = holding ? tx : restX + Math.sin(t * 0.9) * 6;
      const endY = holding ? ty : restY + Math.cos(t * 0.7) * 4;
      // verlet integration with gravity
      for (let i = 1; i < N - 1; i++) {
        const vx = (px[i] - ox[i]) * 0.985;
        const vy = (py[i] - oy[i]) * 0.985;
        ox[i] = px[i];
        oy[i] = py[i];
        px[i] += vx;
        py[i] += vy + 0.35;
      }
      // ends: spool fixed, needle eased toward the hand
      px[0] = spoolX;
      py[0] = spoolY;
      px[N - 1] += (endX - px[N - 1]) * 0.35;
      py[N - 1] += (endY - py[N - 1]) * 0.35;
      for (let k = 0; k < 14; k++) {
        for (let i = 0; i < N - 1; i++) {
          const dx = px[i + 1] - px[i];
          const dy = py[i + 1] - py[i];
          const d = Math.hypot(dx, dy) || 0.0001;
          if (d <= seg) continue; // a thread can go slack but not stretch
          const diff = (d - seg) / d / 2;
          const fx = dx * diff;
          const fy = dy * diff;
          if (i !== 0) {
            px[i] += fx;
            py[i] += fy;
          }
          if (i + 1 !== N - 1) {
            px[i + 1] -= fx;
            py[i + 1] -= fy;
          }
        }
        px[0] = spoolX;
        py[0] = spoolY;
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      // spool
      ctx.save();
      ctx.translate(spoolX, spoolY);
      ctx.fillStyle = "#171614";
      ctx.fillRect(-15, -22, 30, 5);
      ctx.fillRect(-15, 17, 30, 5);
      ctx.fillStyle = THREAD;
      ctx.fillRect(-11, -17, 22, 34);
      ctx.strokeStyle = "rgba(0,0,0,0.18)";
      for (let y = -15; y < 17; y += 3) {
        ctx.beginPath();
        ctx.moveTo(-11, y);
        ctx.lineTo(11, y + 1.5);
        ctx.stroke();
      }
      ctx.restore();
      // thread
      ctx.strokeStyle = THREAD;
      ctx.lineWidth = 1.6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(px[0], py[0]);
      for (let i = 1; i < N - 1; i++) {
        const mx = (px[i] + px[i + 1]) / 2;
        const my = (py[i] + py[i + 1]) / 2;
        ctx.quadraticCurveTo(px[i], py[i], mx, my);
      }
      ctx.lineTo(px[N - 1], py[N - 1]);
      ctx.stroke();
      // needle, pointing along the last stretch of thread
      const a = Math.atan2(py[N - 1] - py[N - 4], px[N - 1] - px[N - 4]);
      ctx.save();
      ctx.translate(px[N - 1], py[N - 1]);
      ctx.rotate(a);
      ctx.strokeStyle = "#4a4740";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-6, 0);
      ctx.lineTo(26, 0);
      ctx.stroke();
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(-2, 0, 3.2, 1.4, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    };

    let raf = 0;
    let frame = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (document.hidden) return;
      step();
      draw();
      if (++frame % 4 === 0) {
        // stitch detection: the needle tip near a notch's hole
        const a = Math.atan2(py[N - 1] - py[N - 4], px[N - 1] - px[N - 4]);
        const tipX = px[N - 1] + Math.cos(a) * 24;
        const tipY = py[N - 1] + Math.sin(a) * 24;
        let hit: string | null = null;
        for (const c of notchCenters()) {
          if (Math.hypot(c.x - tipX, c.y - tipY) < 46 || Math.hypot(c.x - px[N - 1], c.y - py[N - 1]) < 46) hit = c.id;
        }
        if (hit && hit !== activeRef.current) setActive(hit);
      }
    };

    if (reduced) {
      for (let k = 0; k < 400; k++) step();
      draw();
    } else {
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      sec.removeEventListener("pointermove", onMove);
      sec.removeEventListener("pointerdown", onDown);
      sec.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const current = notches.find((n) => n.id === active);

  return (
    <section
      ref={section}
      aria-labelledby="pattern-title"
      className="relative min-h-[100svh] select-none overflow-hidden bg-kraft text-ink"
    >
      {/* the pattern sheet: centimetre grid, construction lines, a cut piece */}
      <div aria-hidden className="pattern-grid pointer-events-none absolute inset-0" />
      <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
        <path d="M3 8 L58 8 L62 30 L56 96 L3 96 Z" fill="none" stroke="#171614" strokeOpacity="0.18" strokeWidth="0.15" vectorEffect="non-scaling-stroke" />
        <path d="M5 11 L56 11 L59.5 30 L54 93 L5 93 Z" fill="none" stroke={THREAD} strokeOpacity="0.35" strokeWidth="0.15" strokeDasharray="1 0.8" vectorEffect="non-scaling-stroke" />
        <line x1="30" y1="14" x2="30" y2="88" stroke="#171614" strokeOpacity="0.15" strokeWidth="0.12" vectorEffect="non-scaling-stroke" />
      </svg>

      <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 z-10 h-full w-full" />

      <div className="relative z-[5] mx-auto flex min-h-[100svh] max-w-frame flex-col px-5 pb-10 pt-24 md:px-10 md:pt-28">
        <p className="fade-in font-mono text-[10px] uppercase tracking-[0.22em] text-ink/60">
          Piece 01 · Ayal · cut one · <span className="text-[#b3361a]">grain ↕</span>
        </p>

        <h1 id="pattern-title" className="mt-[8vh] md:mt-[9vh] md:w-[62%]">
          <span className="sr-only">{site.name}</span>
          <svg aria-hidden viewBox="0 0 1000 330" className="pattern-name w-full overflow-visible">
            {[
              { text: "AYALNESH", y: 150, italic: false },
              { text: "WORKU BELETE", y: 300, italic: true },
            ].map((l) => (
              <g key={l.text} style={{ fontFamily: "var(--font-serif)", fontStyle: l.italic ? "italic" : "normal" }}>
                <text x="0" y={l.y} fontSize="168" textLength="990" lengthAdjust="spacingAndGlyphs" fill="none" stroke={THREAD} strokeWidth="10" strokeDasharray="10 9" strokeLinejoin="round" opacity="0.55" className="seam">
                  {l.text}
                </text>
                <text x="0" y={l.y} fontSize="168" textLength="990" lengthAdjust="spacingAndGlyphs" fill="#171614">
                  {l.text}
                </text>
              </g>
            ))}
          </svg>
        </h1>

        <p className="fade-in mt-6 flex flex-wrap gap-x-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/70" style={{ ["--delay" as string]: "300ms" }}>
          {madeToMeasure.identity.map((x, i) => (
            <span key={x}>
              {i > 0 && <span className="mr-3 text-[#b3361a]">/</span>}
              {x}
            </span>
          ))}
        </p>
        <p className="fade-in mt-5 max-w-md font-serif text-[clamp(1.9rem,3.4vw,3rem)] italic leading-[1.05]" style={{ ["--delay" as string]: "420ms" }}>
          {madeToMeasure.statement}
        </p>

        {/* notches */}
        <nav aria-label="Stitch through a notch" className="relative z-20 mt-12 flex flex-wrap gap-3 md:static md:mt-0">
          {notches.map((n) => {
            const on = active === n.id;
            return (
              <Link
                key={n.id}
                href={n.href}
                ref={(el) => {
                  notchRefs.current[n.id] = el;
                }}
                onPointerDown={(e) => (lastPointer.current = e.pointerType)}
                onPointerEnter={() => setActive(n.id)}
                onFocus={() => setActive(n.id)}
                onClick={(e) => {
                  // on touch, the first tap stitches (previews), the second opens
                  if (lastPointer.current !== "mouse" && activeRef.current !== n.id) {
                    e.preventDefault();
                    setActive(n.id);
                  }
                }}
                style={{ ["--x" as string]: spots[n.id].x, ["--y" as string]: spots[n.id].y }}
                className={`notch group flex items-center gap-2.5 border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 md:absolute md:left-[var(--x)] md:top-[var(--y)] md:-translate-x-1/2 md:-translate-y-1/2 ${
                  on ? "border-[#b3361a] bg-[#b3361a] text-[#f6efe0]" : "border-ink/30 bg-[#f1e6cf]/80 hover:border-ink"
                }`}
              >
                <span data-hole className={`relative grid h-4 w-4 place-items-center rounded-full border ${on ? "border-[#f6efe0]" : "border-ink/50"}`}>
                  {on && <span className="absolute h-px w-3 rotate-45 bg-[#f6efe0]" />}
                  {on && <span className="absolute h-px w-3 -rotate-45 bg-[#f6efe0]" />}
                </span>
                {n.label}
              </Link>
            );
          })}
        </nav>

        {/* what the stitch reveals */}
        <div aria-live="polite" className="relative z-20 mt-8 min-h-[8.5rem] md:mt-12 md:w-[24rem]">
          {current ? (
            <div key={current.id} className="stitch-in border border-ink bg-[#f6efe0] p-5 shadow-[6px_6px_0_rgba(23,22,20,0.9)]">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#b3361a]">Stitched · {current.label}</p>
              <p className="mt-2 text-base leading-snug">{current.line}</p>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/60">Connected to · {current.links.join(" · ")}</p>
              <button
                type="button"
                onClick={() => router.push(current.href)}
                className="group mt-4 inline-flex items-center gap-2 bg-ink px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#f6efe0] hover:bg-[#b3361a]"
              >
                Open {current.label} <ArrowUpRight size={13} strokeWidth={1.5} />
              </button>
            </div>
          ) : (
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/60">
              <span className="text-[#b3361a]">✂</span> Pull the thread through a notch
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
