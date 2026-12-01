import Image from "next/image";
import { Download } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import Archive from "@/components/universe/Archive";
import { aboutShort, curiosities, pages, philosophy, portrait, site } from "@/content/site";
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

      {/* The quiet room */}
      <section aria-labelledby="about-title" className="bg-ivory text-ink">
        <div className="mx-auto max-w-frame px-5 pb-24 pt-32 md:px-10 md:pb-32 md:pt-44">
          <p className="fade-in font-mono text-[10px] uppercase tracking-[0.2em] text-muted">05 · About</p>
          <h1 id="about-title" className="fade-in mt-6 max-w-[16ch] font-serif text-[clamp(2.6rem,6vw,5.75rem)] leading-[0.98] tracking-[-0.02em]" style={{ ["--delay" as string]: "100ms" }}>
            Ayalnesh Worku Belete<span className="text-accent">.</span>
          </h1>

          <div className="mt-16 grid grid-cols-1 gap-14 md:mt-20 md:grid-cols-12 md:gap-6">
            <figure className="fade-in md:col-span-4" style={{ ["--delay" as string]: "200ms" }}>
              <Image src={portrait.src} alt={portrait.alt} width={portrait.width} height={portrait.height} priority sizes="(min-width: 768px) 30vw, 100vw" className="aspect-[4/5] w-full object-cover object-top" />
              <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Ayal · Bahir Dar, Ethiopia</figcaption>
            </figure>

            <div className="md:col-span-6 md:col-start-6">
              <div className="fade-in space-y-5 text-lg leading-relaxed" style={{ ["--delay" as string]: "300ms" }}>
                {aboutShort.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="fade-in mt-14" style={{ ["--delay" as string]: "380ms" }}>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">What I hold on to</p>
                <ol className="mt-4">
                  {philosophy.map((line, i) => (
                    <li key={line} className="grid grid-cols-[2.5rem_1fr] border-t border-ink/15 py-4 font-serif text-2xl leading-snug md:text-3xl">
                      <span className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</span>
                      {line}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="fade-in mt-14" style={{ ["--delay" as string]: "440ms" }}>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Curious about</p>
                <p className="mt-4 text-lg leading-relaxed">{curiosities.map((c) => c.topic).join(" · ")}</p>
              </div>

              <a
                href={site.cv}
                download
                className="fade-in mt-12 inline-flex items-center gap-2 bg-ink px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-accent"
                style={{ ["--delay" as string]: "500ms" }}
              >
                <Download size={14} strokeWidth={1.5} /> Full CV (PDF)
              </a>
            </div>
          </div>
        </div>
      </section>

      <Archive />
    </>
  );
}
