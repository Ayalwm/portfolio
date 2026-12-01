"use client";
import { useEffect, useRef, useState } from "react";

/**
 * The opening structure: stacked, twisting square "floors" joined by
 * vertical connections — systems built level on level. Three.js is loaded
 * lazily; without WebGL (or with reduced motion) a static SVG stands in.
 */
export default function Lattice({ className = "" }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvasTest = document.createElement("canvas");
    const gl = canvasTest.getContext("webgl2") || canvasTest.getContext("webgl");
    if (!gl) {
      setFallback(true);
      return;
    }

    let disposed = false;
    let cleanup = () => {};

    import("three").then((THREE) => {
      if (disposed) return;
      const small = window.innerWidth < 768;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 1.75));
      el.appendChild(renderer.domElement);
      renderer.domElement.setAttribute("aria-hidden", "true");

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
      camera.position.set(0, 0.4, small ? 19 : 16);

      const tower = new THREE.Group();
      scene.add(tower);

      const LEVELS = small ? 11 : 15;
      const ink = new THREE.Color("#efe6d2");
      const accent = new THREE.Color("#c2410c");
      const gold = new THREE.Color("#e0a54a");

      const corners: InstanceType<typeof THREE.Vector3>[][] = [];
      const framePositions: number[] = [];
      const linkPositions: number[] = [];
      const pointPositions: number[] = [];
      const pointColors: number[] = [];

      for (let i = 0; i < LEVELS; i++) {
        const t = i / (LEVELS - 1);
        const y = (t - 0.5) * 7.2;
        const size = 1.15 + Math.sin(t * Math.PI) * 1.5; // waist-out silhouette
        const rot = t * Math.PI * 0.75;
        const level: InstanceType<typeof THREE.Vector3>[] = [];
        for (let k = 0; k < 4; k++) {
          const a = rot + (k * Math.PI) / 2 + Math.PI / 4;
          level.push(new THREE.Vector3(Math.cos(a) * size, y, Math.sin(a) * size));
        }
        corners.push(level);
        for (let k = 0; k < 4; k++) {
          const p = level[k];
          const q = level[(k + 1) % 4];
          framePositions.push(p.x, p.y, p.z, q.x, q.y, q.z);
          pointPositions.push(p.x, p.y, p.z);
          const c = (i === 4 && k === 1) || (i === 10 && k === 3) ? accent : i === 7 && k === 0 ? gold : ink;
          pointColors.push(c.r, c.g, c.b);
        }
      }
      for (let i = 0; i < LEVELS - 1; i++) {
        for (let k = 0; k < 4; k++) {
          const p = corners[i][k];
          const q = corners[i + 1][k];
          linkPositions.push(p.x, p.y, p.z, q.x, q.y, q.z);
          if (i % 3 === 0) {
            const r = corners[i + 1][(k + 1) % 4];
            linkPositions.push(p.x, p.y, p.z, r.x, r.y, r.z); // cross bracing
          }
        }
      }

      const mk = (pos: number[]) => {
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
        return g;
      };
      const frames = new THREE.LineSegments(mk(framePositions), new THREE.LineBasicMaterial({ color: ink, transparent: true, opacity: 0.55 }));
      const links = new THREE.LineSegments(mk(linkPositions), new THREE.LineBasicMaterial({ color: ink, transparent: true, opacity: 0.16 }));
      const pg = mk(pointPositions);
      pg.setAttribute("color", new THREE.Float32BufferAttribute(pointColors, 3));
      const points = new THREE.Points(pg, new THREE.PointsMaterial({ size: small ? 0.09 : 0.075, vertexColors: true, sizeAttenuation: true }));
      tower.add(frames, links, points);

      // A slow "data" particle that travels the vertical links.
      const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 12), new THREE.MeshBasicMaterial({ color: accent }));
      tower.add(pulse);

      // Faint ground grid for architectural depth.
      const grid = new THREE.GridHelper(40, 40, 0x3a3833, 0x2a2926);
      grid.position.y = -4.4;
      (grid.material as InstanceType<typeof THREE.Material>).transparent = true;
      (grid.material as InstanceType<typeof THREE.Material>).opacity = 0.35;
      scene.add(grid);

      const resize = () => {
        const w = el.clientWidth;
        const h = el.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / Math.max(h, 1);
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      let tx = 0;
      let ty = 0;
      const onPointer = (e: PointerEvent) => {
        tx = (e.clientX / window.innerWidth - 0.5) * 2;
        ty = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener("pointermove", onPointer, { passive: true });

      let visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(el);

      let raf = 0;
      let last = performance.now();
      let time = 0;
      const tick = (now: number) => {
        raf = requestAnimationFrame(tick);
        if (!visible || document.hidden) {
          last = now;
          return;
        }
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        time += dt;
        tower.rotation.y += dt * 0.12;
        tower.rotation.x += (ty * 0.18 - tower.rotation.x) * 0.04;
        camera.position.x += (tx * 1.6 - camera.position.x) * 0.03;
        camera.lookAt(0, 0, 0);
        // pulse climbs corner 0 from bottom to top, then repeats
        const f = (time * 0.35) % 1;
        const idx = Math.min(Math.floor(f * (LEVELS - 1)), LEVELS - 2);
        const local = f * (LEVELS - 1) - idx;
        pulse.position.lerpVectors(corners[idx][0], corners[idx + 1][0], local);
        renderer.render(scene, camera);
      };

      if (reduced) {
        renderer.render(scene, camera);
      } else {
        raf = requestAnimationFrame(tick);
      }

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onPointer);
        scene.traverse((o) => {
          const m = o as unknown as { geometry?: { dispose(): void }; material?: { dispose(): void } };
          m.geometry?.dispose();
          m.material?.dispose();
        });
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div ref={host} className={`[&>canvas]:h-full [&>canvas]:w-full ${className}`}>
      {fallback && (
        <svg viewBox="-60 -60 120 120" className="h-full w-full opacity-60" aria-hidden>
          {Array.from({ length: 9 }).map((_, i) => {
            const s = 14 + Math.sin((i / 8) * Math.PI) * 18;
            return (
              <rect key={i} x={-s} y={-s} width={s * 2} height={s * 2} fill="none" stroke="#efe6d2" strokeOpacity={0.35} transform={`rotate(${i * 10}) translate(0 ${(i - 4) * 1.5})`} />
            );
          })}
        </svg>
      )}
    </div>
  );
}
