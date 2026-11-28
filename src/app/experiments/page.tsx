import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ContactCta from "@/components/ContactCta";
import ExperimentsList from "@/components/ExperimentsList";
import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import { experiments, pages } from "@/content/site";
import { absoluteUrl, breadcrumbs, pageMetadata, personRef } from "@/lib/seo";

export const metadata = pageMetadata("experiments");

const kinds = ["Prototype", "Learning", "Practice"] as const;
const kindNote: Record<(typeof kinds)[number], string> = {
  Prototype: "an idea tested far enough to work",
  Learning: "built to learn a stack properly",
  Practice: "repetition until it sticks",
};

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
        title={
          <>
            Smaller builds, <em>side quests</em> &amp; practice.
          </>
        }
        lede="Not products: this is where I try a stack, test an idea or practise until something sticks. Each one links to its code or a live demo."
      >
        <dl className="fade-in mt-12 grid grid-cols-1 gap-x-8 border-t border-line pt-5 sm:grid-cols-3" style={{ ["--delay" as string]: "450ms" }}>
          {kinds.map((k) => (
            <div key={k} className="flex items-baseline gap-3 py-1.5 text-sm">
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">{k}</dt>
              <dd className="text-muted">{kindNote[k]}</dd>
            </div>
          ))}
        </dl>
      </PageIntro>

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

      <ContactCta />
    </>
  );
}
