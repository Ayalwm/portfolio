"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { mainNav, site } from "@/content/site";

// Pages whose header sits on a dark background: the nav uses light text until scrolled.
const darkHeaderPaths = ["/work/tailors"];

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

export default function Nav() {
  const pathname = usePathname() ?? "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const onDark = darkHeaderPaths.includes(pathname) && !scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color] duration-500 ${
        scrolled && !open ? "border-b border-line bg-ivory/95 backdrop-blur-md" : "border-b border-transparent"
      } ${onDark ? "text-[#efe6d2] [&_.nav-link]:text-[#efe6d2]/70 [&_.nav-link:hover]:text-[#efe6d2] [&_.nav-link[aria-current]]:text-[#efe6d2]" : "text-ink"}`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-frame items-center justify-between px-5 md:h-20 md:px-10">
        <Link href="/" aria-label="Ayal, home" className="group relative z-10 font-serif text-2xl leading-none tracking-tight">
          AYAL<span className="inline-block text-accent transition-transform duration-500 group-hover:translate-x-1">.</span>
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          <ul className="flex items-center gap-8 text-sm">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`nav-link relative pb-1 transition-colors ${active ? "text-ink" : "text-muted hover:text-ink"}`}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-current transition-transform duration-500 ease-out ${
                        active ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                    {active && <span aria-hidden className="absolute -right-2.5 top-0 h-1 w-1 rounded-full bg-accent" />}
                  </Link>
                </li>
              );
            })}
          </ul>
          <a
            href={site.cv}
            download
            className={`inline-flex items-center gap-2 border border-current px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
              onDark ? "hover:bg-[#efe6d2] hover:text-forest" : "hover:bg-ink hover:text-ivory"
            }`}
          >
            <Download size={13} strokeWidth={1.5} /> CV
          </a>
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
          {mainNav.map((item, i) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href} className="overflow-hidden border-b border-line">
                <Link
                  href={item.href}
                  tabIndex={open ? 0 : -1}
                  aria-current={active ? "page" : undefined}
                  style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
                  className={`flex items-baseline justify-between py-4 font-serif text-5xl transition-transform duration-700 ease-out ${
                    open ? "translate-y-0" : "translate-y-full"
                  } ${active ? "italic text-accent" : ""}`}
                >
                  {item.label}
                  <span className="font-mono text-xs not-italic text-muted">0{i + 1}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            <span className="pulse-dot relative h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            {site.availability}
          </p>
          <a
            href={site.cv}
            download
            tabIndex={open ? 0 : -1}
            className="inline-flex items-center gap-2 border border-ink px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em]"
          >
            <Download size={13} strokeWidth={1.5} /> CV
          </a>
        </div>
      </div>
    </header>
  );
}
