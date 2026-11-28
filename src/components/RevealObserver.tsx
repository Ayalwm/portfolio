"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Adds `is-visible` to every `.reveal` element as it scrolls into view.
 * Uses IntersectionObserver, plus a plain scroll check as a fallback so
 * content can never get stuck hidden if observer callbacks are delayed.
 */
export default function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const pending = new Set(document.querySelectorAll<HTMLElement>(".reveal"));
    const show = (el: Element) => {
      el.classList.add("is-visible");
      pending.delete(el as HTMLElement);
    };

    const check = () => {
      const limit = window.innerHeight * 0.95;
      pending.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < limit && r.bottom > 0) show(el);
      });
      if (pending.size === 0) window.removeEventListener("scroll", check);
    };

    let io: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              show(e.target);
              io?.unobserve(e.target);
            }
          }),
        { rootMargin: "0px 0px -5% 0px", threshold: 0 },
      );
      pending.forEach((el) => io!.observe(el));
    }

    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    check();

    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [pathname]);
  return null;
}
