import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { aboutShort, intro, pages, portrait, site } from "@/content/site";
import { absoluteUrl, breadcrumbs, pageMetadata, personRef } from "@/lib/seo";

export const metadata = pageMetadata("about", { ogType: "profile" });

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          { "@type": "AboutPage", url: absoluteUrl(pages.about.path), name: `${pages.about.title} — Ayalnesh Worku Belete`, description: pages.about.description, mainEntity: personRef },
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "About", path: pages.about.path },
          ]),
        ]}
      />

      <section aria-labelledby="about-title" className="mx-auto max-w-frame px-5 pb-24 pt-32 md:px-10 md:pb-32 md:pt-44">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-6">
          <figure className="fade-in md:col-span-5">
            <Image
              src={portrait.src}
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
              priority
              sizes="(min-width: 768px) 38vw, 100vw"
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Ayal · Bahir Dar, Ethiopia</figcaption>
          </figure>

          <div className="md:col-span-6 md:col-start-7">
            <h1
              id="about-title"
              className="fade-in font-serif text-[clamp(2.4rem,4.6vw,4.5rem)] leading-[1] tracking-[-0.02em]"
              style={{ ["--delay" as string]: "120ms" }}
            >
              {intro.belief.replace("not the same thing.", "")}
              <em className="text-accent">not the same thing</em>.
            </h1>

            <div className="fade-in mt-10 space-y-5 text-lg leading-relaxed" style={{ ["--delay" as string]: "240ms" }}>
              {aboutShort.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <ol className="fade-in mt-12 border-b border-ink" style={{ ["--delay" as string]: "340ms" }}>
              {aboutShort.timeline.map((t) => (
                <li key={t.what} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-ink py-4 sm:grid-cols-[7.5rem_1fr_auto]">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{t.years}</span>
                  <span className="font-serif text-2xl leading-tight">{t.what}</span>
                  <span className="col-start-2 text-sm text-muted sm:col-start-auto sm:text-right">{t.role}</span>
                </li>
              ))}
            </ol>

            <div className="fade-in mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ ["--delay" as string]: "420ms" }}>
              <a
                href={site.cv}
                download
                className="inline-flex items-center gap-2 bg-ink px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-accent"
              >
                <Download size={14} strokeWidth={1.5} /> Full CV
              </a>
              <a href="https://finot.tech" target="_blank" rel="noopener noreferrer" className="link-draw inline-flex items-center gap-1.5 pb-0.5 text-sm">
                Finot Technologies <ArrowUpRight size={14} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
