import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import ProjectList from "@/components/ProjectList";
import { pages, workList } from "@/content/site";
import { absoluteUrl, breadcrumbs, pageMetadata, personRef } from "@/lib/seo";

export const metadata = pageMetadata("work");

export default function WorkPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@type": "CollectionPage",
            url: absoluteUrl(pages.work.path),
            name: `${pages.work.title} — Ayalnesh Worku Belete`,
            description: pages.work.description,
            author: personRef,
            mainEntity: {
              "@type": "ItemList",
              itemListElement: workList.map((w, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: w.name,
                url: absoluteUrl(w.href ?? `/work#${w.id}`),
              })),
            },
          },
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Work", path: pages.work.path },
          ]),
        ]}
      />

      <section aria-labelledby="work-title" className="mx-auto max-w-frame px-5 pb-24 pt-32 md:px-10 md:pb-32 md:pt-44">
        <h1 id="work-title" className="line-mask font-serif text-[clamp(3.5rem,10vw,9rem)] leading-[0.85] tracking-[-0.03em]">
          <span>
            Work<span className="text-accent">.</span>
          </span>
        </h1>
        <p className="fade-in mt-6 max-w-md text-lg text-muted" style={{ ["--delay" as string]: "250ms" }}>
          Things I&apos;ve built for real use.
        </p>

        <div className="fade-in mt-16 md:mt-20" style={{ ["--delay" as string]: "350ms" }}>
          <ProjectList detailed />
        </div>

        <Link href="/experiments" className="group mt-16 inline-flex items-center gap-2 text-lg">
          <span className="link-draw pb-0.5">Smaller builds live in Experiments</span>
          <ArrowUpRight size={17} strokeWidth={1.5} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </section>
    </>
  );
}
