import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { finotPage, pages } from "@/content/site";
import { absoluteUrl, breadcrumbs, pageMetadata, personRef } from "@/lib/seo";

export const metadata = pageMetadata("finot");

export default function FinotPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@type": "Organization",
            name: "Finot Technologies",
            url: "https://finot.tech",
            foundingDate: "2026",
            foundingLocation: { "@type": "Place", name: "Bahir Dar, Ethiopia" },
            founder: [personRef],
            description: finotPage.line,
          },
          { "@type": "WebPage", url: absoluteUrl(pages.finot.path), name: pages.finot.title, description: pages.finot.description, author: personRef },
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Finot", path: pages.finot.path },
          ]),
        ]}
      />

      <section aria-labelledby="finot-title" className="relative overflow-hidden bg-navy text-white">
        {/* navy wool, stitched in gold */}
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-50" style={{ backgroundImage: "repeating-linear-gradient(60deg, rgba(255,255,255,0.035) 0 2px, transparent 2px 7px), repeating-linear-gradient(-60deg, rgba(255,255,255,0.025) 0 2px, transparent 2px 7px)" }} />
        <div aria-hidden className="pointer-events-none absolute inset-4 border border-dashed border-[#e0a54a]/40 md:inset-8" />
        <div className="relative mx-auto max-w-frame px-5 pb-24 pt-32 md:px-10 md:pb-32 md:pt-44">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-7">
              <p className="fade-in font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">04 · The company · Since August 2026</p>
              <h1 className="line-mask mt-6 font-serif text-[clamp(4rem,12vw,10rem)] leading-[0.82] tracking-[-0.03em]">
                <span>Finot</span>
              </h1>
              <p className="fade-in mt-8 max-w-lg font-serif text-[clamp(1.6rem,3vw,2.5rem)] italic leading-[1.1]" style={{ ["--delay" as string]: "250ms" }}>
                {finotPage.line}
              </p>
            </div>
            <div className="fade-in lg:col-span-4 lg:col-start-9 lg:self-end" style={{ ["--delay" as string]: "300ms" }}>
              <Image src="/work/finot-logo.webp" alt="Finot Technologies logo" width={640} height={640} priority sizes="240px" className="w-48 md:w-56" />
            </div>
          </div>

          {/* Me → Finot → what it makes */}
          <div className="mt-24 grid grid-cols-1 gap-px bg-white/15 md:grid-cols-3">
            <div className="reveal bg-navy p-6 md:p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#e0a54a]">The founders</p>
              <p className="mt-4 text-lg leading-snug">{finotPage.how}</p>
            </div>
            <div className="reveal bg-navy p-6 md:p-8" style={{ ["--delay" as string]: "80ms" }}>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#e0a54a]">My part</p>
              <p className="mt-4 text-lg leading-snug">{finotPage.me}</p>
            </div>
            <div className="reveal bg-navy p-6 md:p-8" style={{ ["--delay" as string]: "160ms" }}>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#e0a54a]">What it makes</p>
              <ul className="mt-4">
                {finotPage.outputs.map((o) => {
                  const external = o.href.startsWith("http");
                  const inner = (
                    <>
                      <span className="font-serif text-2xl">{o.name}</span>
                      <span className="flex items-center gap-1.5 text-xs text-white/60">
                        {o.note} <ArrowUpRight size={12} strokeWidth={1.5} />
                      </span>
                    </>
                  );
                  return (
                    <li key={o.name} className="border-t border-white/15 first:border-t-0">
                      {external ? (
                        <a href={o.href} target="_blank" rel="noopener noreferrer" className="flex items-baseline justify-between gap-4 py-3 hover:text-[#e0a54a]">
                          {inner}
                        </a>
                      ) : (
                        <Link href={o.href} className="flex items-baseline justify-between gap-4 py-3 hover:text-[#e0a54a]">
                          {inner}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <a href="https://finot.tech" target="_blank" rel="noopener noreferrer" className="link-draw mt-12 inline-flex items-center gap-1.5 pb-0.5 text-sm">
            finot.tech <ArrowUpRight size={14} strokeWidth={1.5} />
          </a>
        </div>
      </section>
    </>
  );
}
