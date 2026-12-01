"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { destinations, site } from "@/content/site";

function currentLabel(pathname: string) {
  if (pathname === "/") return "00 / Entrance";
  if (pathname.startsWith("/work")) return "01 / Workshop";
  if (pathname.startsWith("/experiments")) return "03 / Laboratory";
  if (pathname.startsWith("/finot")) return "04 / Finot";
  if (pathname.startsWith("/about")) return "05 / About";
  if (pathname.startsWith("/contact")) return "06 / Contact";
  return "";
}

/**
 * A small floating header (it inverts over any background via mix-blend-difference)
 * plus a full-screen index of the six destinations.
 */
export default function Nav() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    // While the Index is open, everything behind it is inert (no focus, no clicks).
    for (const id of ["main"]) {
      const el = document.getElementById(id);
      if (el) el.inert = open;
    }
    const footer = document.querySelector("footer");
    if (footer) footer.inert = open;
    document.body.style.overflow = open ? "hidden" : "";
    if (open) setTimeout(() => firstLink.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        button.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const swatch = hovered !== null ? destinations[hovered].swatch : "#171614";

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 text-white mix-blend-difference">
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-frame items-center justify-between px-5 md:h-20 md:px-10">
          <Link href="/" aria-label="Ayal, home" className="pointer-events-auto font-serif text-2xl leading-none tracking-tight">
            AYAL.
          </Link>
          <p className="hidden font-mono text-[10px] uppercase tracking-[0.2em] opacity-80 sm:block" aria-hidden>
            {currentLabel(pathname)}
          </p>
          <div className="pointer-events-auto flex items-center gap-3 md:gap-4">
            <a
              href={site.cv}
              download
              className="hidden items-center gap-2 border border-white/70 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors hover:bg-white hover:text-black sm:inline-flex"
            >
              <Download size={12} strokeWidth={1.5} /> CV
            </a>
            <button
              ref={button}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="index-overlay"
              className="group inline-flex items-center gap-3 border border-white/70 py-2 pl-3 pr-2.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors hover:bg-white hover:text-black"
            >
              Index
              <span className="grid grid-cols-3 gap-[3px]" aria-hidden>
                {Array.from({ length: 6 }).map((_, i) => (
                  <span key={i} className="h-[3px] w-[3px] bg-current transition-transform duration-300 group-hover:scale-125" />
                ))}
              </span>
            </button>
          </div>
        </nav>
      </header>

      <div
        id="index-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Index"
        className={`fixed inset-0 z-[60] flex flex-col text-[#f3eee4] transition-[opacity,visibility,background-color] duration-500 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        style={{ backgroundColor: swatch === "#ebe4d6" || swatch === "#e0a54a" ? "#171614" : swatch }}
      >
        <div className="mx-auto flex h-16 w-full max-w-frame items-center justify-between px-5 md:h-20 md:px-10">
          <Link href="/" tabIndex={open ? 0 : -1} className="font-serif text-2xl">
            AYAL.
          </Link>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              button.current?.focus();
            }}
            tabIndex={open ? 0 : -1}
            className="border border-[#f3eee4]/60 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] hover:bg-[#f3eee4] hover:text-[#171614]"
          >
            Close
          </button>
        </div>

        <ol className="mx-auto flex w-full max-w-frame flex-1 flex-col justify-center px-5 md:px-10">
          {destinations.map((d, i) => {
            const active = d.href.split("#")[0] === pathname || (d.href === "/work" && pathname.startsWith("/work"));
            return (
              <li key={d.n} className="overflow-hidden border-b border-[#f3eee4]/15">
                <Link
                  ref={i === 0 ? firstLink : undefined}
                  href={d.href}
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  onPointerEnter={() => setHovered(i)}
                  onPointerLeave={() => setHovered(null)}
                  onFocus={() => setHovered(i)}
                  aria-current={active ? "page" : undefined}
                  style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
                  className={`group grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-3 transition-transform duration-700 ease-out md:grid-cols-[5rem_1fr_16rem] md:py-4 ${
                    open ? "translate-y-0" : "translate-y-full"
                  }`}
                >
                  <span className="font-mono text-[11px] opacity-60">{d.n}</span>
                  <span className={`font-serif text-[clamp(2.4rem,7vw,5.5rem)] uppercase leading-[0.95] transition-transform duration-500 group-hover:translate-x-3 ${active ? "italic" : ""}`}>
                    {d.name}
                  </span>
                  <span className="hidden text-right font-mono text-[10px] uppercase tracking-[0.18em] opacity-60 md:block">{d.note}</span>
                </Link>
              </li>
            );
          })}
        </ol>

        <div className="mx-auto flex w-full max-w-frame flex-wrap items-center justify-between gap-4 px-5 pb-8 font-mono text-[10px] uppercase tracking-[0.18em] opacity-70 md:px-10">
          <a href={`mailto:${site.email}`} tabIndex={open ? 0 : -1} className="hover:opacity-100">
            {site.email}
          </a>
          <span className="flex gap-6">
            <a href={site.links.github} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="inline-flex items-center gap-1">
              GitHub <ArrowUpRight size={11} />
            </a>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="inline-flex items-center gap-1">
              LinkedIn <ArrowUpRight size={11} />
            </a>
            <a href={site.cv} download tabIndex={open ? 0 : -1}>
              CV
            </a>
          </span>
        </div>
      </div>
    </>
  );
}
