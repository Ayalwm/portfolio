import Link from "next/link";
import { destinations, site } from "@/content/site";
import LocalTime from "./LocalTime";

export default function Footer() {
  return (
    <footer className="border-t border-[#efe6d2]/10 bg-[#121110] text-[#efe6d2]">
      <div className="mx-auto grid max-w-frame grid-cols-1 gap-10 px-5 py-14 md:grid-cols-12 md:gap-6 md:px-10">
        <div className="md:col-span-5">
          <Link href="/" className="font-serif text-4xl leading-none">
            {site.name}
          </Link>
          <p className="mt-3 text-sm text-[#efe6d2]/60">Software engineer &amp; product builder · Bahir Dar, Ethiopia</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-6 md:col-start-7">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-3">
            {destinations.map((d) => (
              <li key={d.n}>
                <Link href={d.href} className="group flex items-baseline gap-2 text-[#efe6d2]/70 hover:text-[#efe6d2]">
                  <span className="font-mono text-[10px] text-[#efe6d2]/40">{d.n}</span>
                  {d.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-[#efe6d2]/10">
        <div className="mx-auto flex max-w-frame flex-col gap-2 px-5 py-5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#efe6d2]/50 sm:flex-row sm:justify-between md:px-10">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <p className="flex gap-6">
            <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#efe6d2]">GitHub</a>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#efe6d2]">LinkedIn</a>
            <span>
              Bahir Dar · <LocalTime />
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
