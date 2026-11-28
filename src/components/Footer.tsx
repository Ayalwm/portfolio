import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { mainNav, site } from "@/content/site";
import LocalTime from "./LocalTime";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-frame grid-cols-1 gap-10 px-5 py-12 md:grid-cols-12 md:gap-6 md:px-10 md:py-16">
        <div className="md:col-span-5">
          <Link href="/" className="font-serif text-4xl leading-none">
            {site.name}
          </Link>
          <p className="mt-3 text-sm text-muted">Software engineer &amp; product builder · Bahir Dar, Ethiopia</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
          <ul className="space-y-2 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-draw pb-0.5 text-muted hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="space-y-2 text-sm md:col-span-3">
          <li>
            <a href={`mailto:${site.email}`} className="link-draw pb-0.5 text-muted hover:text-ink">
              Email
            </a>
          </li>
          <li>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="link-draw inline-flex items-center gap-1 pb-0.5 text-muted hover:text-ink">
              LinkedIn <ArrowUpRight size={12} strokeWidth={1.5} />
            </a>
          </li>
          <li>
            <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="link-draw inline-flex items-center gap-1 pb-0.5 text-muted hover:text-ink">
              GitHub <ArrowUpRight size={12} strokeWidth={1.5} />
            </a>
          </li>
          <li>
            <a href={site.cv} download className="link-draw pb-0.5 text-muted hover:text-ink">
              CV (PDF)
            </a>
          </li>
        </ul>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-frame flex-col gap-2 px-5 py-5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted sm:flex-row sm:justify-between md:px-10">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <p>
            Bahir Dar · <LocalTime />
          </p>
        </div>
      </div>
    </footer>
  );
}
