import Link from "next/link";
import ContactCta from "@/components/ContactCta";
import Experiments from "@/components/Experiments";
import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import ProjectCard from "@/components/ProjectCard";
import SectionLabel from "@/components/SectionLabel";
import { StoryEntry } from "@/components/StoryEntry";
import { directory, pages, projects } from "@/content/site";
import { absoluteUrl, breadcrumbs, pageMetadata, personRef } from "@/lib/seo";

export const metadata = pageMetadata("work");

// Projects without their own page are told in full here.
const inDetail = projects.filter((p) => ["finot", "storewise", "cafeteria"].includes(p.id));

export default function WorkPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@type": "CollectionPage",
            "@id": `${absoluteUrl(pages.work.path)}#page`,
            url: absoluteUrl(pages.work.path),
            name: `${pages.work.title} — Ayalnesh Worku Belete`,
            description: pages.work.description,
            author: personRef,
            mainEntity: {
              "@type": "ItemList",
              itemListElement: directory.map((d, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: d.name,
                url: absoluteUrl(d.href),
              })),
            },
          },
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Work", path: pages.work.path },
          ]),
        ]}
      />

      <PageIntro
        index="01"
        label="Selected work"
        title={
          <>
            Things I&apos;ve built <em className="text-accent">for real use</em>.
          </>
        }
        lede="A product in daily use, one still being built, the company behind both, a year with a remote team, and the university project where it all started."
      >
        <nav aria-label="Projects on this page" className="fade-in mt-12 border-t border-line pt-5" style={{ ["--delay" as string]: "450ms" }}>
          <ol className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            {directory.map((d, i) => (
              <li key={d.id}>
                <Link href={d.href} className="transition-colors hover:text-accent">
                  <span className="text-accent">{String(i + 1).padStart(2, "0")}</span> {d.name}
                </Link>
              </li>
            ))}
            <li>
              <a href="#experiments" className="transition-colors hover:text-accent">
                <span className="text-accent">+</span> Experiments
              </a>
            </li>
          </ol>
        </nav>
      </PageIntro>

      <section aria-label="Project directory" className="mx-auto max-w-frame space-y-20 px-5 pb-24 md:space-y-28 md:px-10 md:pb-36">
        {directory.map((entry, i) => (
          <ProjectCard key={entry.id} entry={entry} index={i} flip={i % 2 === 1} />
        ))}
      </section>

      <section aria-labelledby="in-detail-title" className="border-t border-line bg-paper/50">
        <div className="mx-auto max-w-frame px-5 pt-24 md:px-10 md:pt-36">
          <div className="reveal grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="md:col-span-7">
              <SectionLabel index="02">In detail</SectionLabel>
              <h2 id="in-detail-title" className="mt-6 font-serif text-[clamp(2.5rem,5.5vw,5rem)] leading-[0.95] tracking-[-0.02em]">
                The company, the team, <em>the first one</em>.
              </h2>
            </div>
            <p className="max-w-sm self-end text-[15px] leading-relaxed text-muted md:col-span-4 md:col-start-9">
              Tailors and Finot Verify have their own pages. These three are told in full here.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-frame space-y-24 px-5 py-20 md:space-y-36 md:px-10 md:py-28">
          {inDetail.map((p, i) => (
            <StoryEntry key={p.id} project={p} flip={i % 2 === 1} />
          ))}
        </div>
      </section>

      <Experiments />
      <ContactCta />
    </>
  );
}
