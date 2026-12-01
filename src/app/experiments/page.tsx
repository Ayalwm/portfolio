import JsonLd from "@/components/JsonLd";
import FieldSketch from "@/components/universe/FieldSketch";
import Specimens from "@/components/universe/Specimens";
import { experiments, pages } from "@/content/site";
import { absoluteUrl, breadcrumbs, pageMetadata, personRef } from "@/lib/seo";

export const metadata = pageMetadata("experiments");

export default function LaboratoryPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@type": "CollectionPage",
            url: absoluteUrl(pages.experiments.path),
            name: `${pages.experiments.title} — Ayalnesh Worku Belete`,
            description: pages.experiments.description,
            author: personRef,
            mainEntity: { "@type": "ItemList", itemListElement: experiments.map((e, i) => ({ "@type": "ListItem", position: i + 1, name: e.name, url: e.href })) },
          },
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Experiments", path: pages.experiments.path },
          ]),
        ]}
      />

      <section aria-labelledby="lab-title" className="relative overflow-hidden bg-[#121110] text-[#efe6d2]">
        <div className="absolute inset-0">
          <FieldSketch />
        </div>
        <div className="pointer-events-none relative mx-auto flex min-h-[78svh] max-w-frame flex-col justify-end px-5 pb-14 pt-32 md:px-10 md:pb-20">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#efe6d2]/50">03 · Laboratory</p>
          <h1 className="line-mask mt-4 font-serif text-[clamp(3.75rem,13vw,12rem)] uppercase leading-[0.82] tracking-[-0.03em]">
            <span>
              Lab<span className="italic text-accent">o</span>ratory
            </span>
          </h1>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
            <p className="max-w-sm text-lg leading-snug text-[#efe6d2]/80">Not products. Where I try a stack or practise until it sticks.</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#efe6d2]/50">Sketch 01 · move your cursor · made for this page</p>
          </div>
        </div>
      </section>

      <section aria-label="Experiments" className="bg-[#1d1c1a] text-[#efe6d2]">
        <div className="mx-auto max-w-frame px-5 py-20 md:px-10 md:py-28">
          <div className="mb-12 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#efe6d2]/50">
            <span>{experiments.length} specimens · drag them around · click to open</span>
            <span className="flex gap-5">
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#c2410c]" />Prototype</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#e0a54a]" />Learning</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#9b958a]" />Practice</span>
            </span>
          </div>
          <Specimens />
        </div>
      </section>
    </>
  );
}
