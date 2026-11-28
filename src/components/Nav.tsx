"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/content/site";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const sections = nav
      .map((n) => document.querySelector<HTMLElement>(n.href))
      .filter((s): s is HTMLElement => Boolean(s));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
        scrolled && !open ? "border-b border-line bg-ivory/95 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-frame items-center justify-between px-5 md:h-20 md:px-10">
        <a href="#top" className="group relative z-10 font-serif text-2xl leading-none tracking-tight" onClick={() => setOpen(false)}>
          AYAL<span className="text-accent transition-transform duration-500 group-hover:inline-block group-hover:translate-x-1">.</span>
        </a>

        <div className="hidden items-center gap-10 md:flex">
          <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            <span className="pulse-dot relative h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            {site.availability}
          </p>
          <ul className="flex items-center gap-8 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={active === item.href ? "true" : undefined}
                  className={`link-draw pb-0.5 transition-colors ${active === item.href ? "text-ink [background-size:100%_1px]" : "text-muted hover:text-ink"}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          className="relative z-10 -mr-2 p-2 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`fixed inset-0 flex flex-col bg-ivory px-5 pb-10 pt-24 transition-[opacity,visibility] duration-500 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="flex flex-1 flex-col justify-center gap-2">
          {nav.map((item, i) => (
            <li key={item.href} className="overflow-hidden border-b border-line">
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
                className={`flex items-baseline justify-between py-4 font-serif text-5xl transition-transform duration-700 ease-out ${
                  open ? "translate-y-0" : "translate-y-full"
                }`}
              >
                {item.label}
                <span className="font-mono text-xs text-muted">0{i + 1}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          <span className="pulse-dot relative h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
          {site.availability}
        </p>
      </div>
    </header>
  );
}
