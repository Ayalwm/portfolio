"use client";
import { useEffect, useRef } from "react";

/** Sketch 01: a field of short lines that turn toward the pointer, like filings near a magnet. */
export default function FieldSketch({ className = "" }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let px = -9999;
    let py = -9999;
    let tx = 0.5;
    let ty = 0.4;
    let raf = 0;
    let t = 0;

    const size = () => {
      dpr = Math.min(window.devicePixelRatio, 2);
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(c);

    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
    };
    const onLeave = () => {
      px = -9999;
      py = -9999;
    };
    c.addEventListener("pointermove", onMove);
    c.addEventListener("pointerleave", onLeave);

    const draw = () => {
      t += 0.008;
      // with no pointer, an invisible attractor drifts slowly
      const ax = px > -9000 ? px : w * (tx + Math.sin(t) * 0.25);
      const ay = py > -9000 ? py : h * (ty + Math.cos(t * 0.8) * 0.2);
      ctx.clearRect(0, 0, w, h);
      const gap = w < 640 ? 22 : 26;
      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          const dx = ax - x;
          const dy = ay - y;
          const d = Math.hypot(dx, dy);
          const a = Math.atan2(dy, dx);
          const near = Math.max(0, 1 - d / 260);
          const len = 5 + near * 9;
          ctx.strokeStyle = near > 0.55 ? `rgba(194,65,12,${0.5 + near * 0.5})` : `rgba(239,230,210,${0.18 + near * 0.6})`;
          ctx.lineWidth = 1 + near;
          ctx.beginPath();
          ctx.moveTo(x - Math.cos(a) * len, y - Math.sin(a) * len);
          ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
          ctx.stroke();
        }
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      c.removeEventListener("pointermove", onMove);
      c.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvas} className={`block h-full w-full touch-none ${className}`} aria-label="Sketch 01: lines that turn toward your cursor" role="img" />;
}
