import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ExperimentsList from "@/components/ExperimentsList";
import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import { experiments, pages } from "@/content/site";
import { absoluteUrl, breadcrumbs, pageMetadata, personRef } from "@/lib/seo";

export const metadata = pageMetadata("experiments");


export default function ExperimentsPage() {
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
            mainEntity: {
              "@type": "ItemList",
              itemListElement: experiments.map((e, i) => ({ "@type": "ListItem", position: i + 1, name: e.name, url: e.href })),
            },
          },
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Experiments", path: pages.experiments.path },
          ]),
        ]}
      />

      <PageIntro
        index="01"
        label="Experiments"
        title={<>Experiments<span className="text-accent">.</span></>}
        lede="Not products. Where I try a stack or practise until it sticks."
      />

      <section aria-label="Experiments list" className="mx-auto max-w-frame px-5 pb-20 md:px-10 md:pb-28">
        <div className="reveal">
          <ExperimentsList />
        </div>
        <p className="reveal mt-12 flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
          Looking for the products and client work?
          <Link href="/work" className="group inline-flex items-center gap-2 font-medium text-ink">
            <span className="link-draw pb-0.5">See selected work</span>
            <ArrowUpRight size={15} strokeWidth={1.5} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </p>
      </section>

    </>
  );
}
