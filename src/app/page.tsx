import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import ProjectList from "@/components/ProjectList";
import { site } from "@/content/site";
import { pageMetadata, personRef } from "@/lib/seo";

export const metadata = pageMetadata("home", { ogType: "profile" });

const more = [
  { href: "/experiments", label: "Experiments" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@type": "ProfilePage",
          "@id": `${site.url}/#profile`,
          url: `${site.url}/`,
          name: site.title,
          isPartOf: { "@id": `${site.url}/#website` },
          mainEntity: personRef,
        }}
      />
      <Hero />

      <section aria-labelledby="work-list-title" className="mx-auto max-w-frame px-5 pb-24 pt-20 md:px-10 md:pb-32 md:pt-28">
        <h2 id="work-list-title" className="mb-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          Selected work
        </h2>
        <div className="reveal">
          <ProjectList />
        </div>
        <nav aria-label="More" className="reveal mt-10 flex flex-wrap gap-x-10 gap-y-3 text-base">
          {more.map((m) => (
            <Link key={m.href} href={m.href} className="group inline-flex items-center gap-1.5">
              <span className="link-draw pb-0.5">{m.label}</span>
              <ArrowUpRight size={15} strokeWidth={1.5} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          ))}
          <a href={`mailto:${site.email}`} className="link-draw pb-0.5 text-muted hover:text-ink">
            {site.email}
          </a>
        </nav>
      </section>
    </>
  );
}
