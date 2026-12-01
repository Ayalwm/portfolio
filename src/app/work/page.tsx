import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { StorewiseInstallation, TailorsInstallation, VerifyInstallation } from "@/components/universe/Installations";
import { pages, workList } from "@/content/site";
import { absoluteUrl, breadcrumbs, pageMetadata, personRef } from "@/lib/seo";

export const metadata = pageMetadata("work");

const cafeteria = workList.find((w) => w.id === "cafeteria")!;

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
              itemListElement: workList.map((w, i) => ({ "@type": "ListItem", position: i + 1, name: w.name, url: absoluteUrl(w.href ?? `/work#${w.id}`) })),
            },
          },
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Work", path: pages.work.path },
          ]),
        ]}
      />

      <header className="relative overflow-hidden bg-kraft">
        <div aria-hidden className="pattern-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto flex max-w-frame flex-col gap-6 px-5 pb-16 pt-32 md:flex-row md:items-end md:justify-between md:px-10 md:pb-20 md:pt-44">
          <p className="absolute left-5 top-24 font-mono text-[10px] uppercase tracking-[0.22em] text-ink/60 md:left-10 md:top-28">
            Piece 02 · the cutting table · <span className="text-[#b3361a]">four pieces</span>
          </p>
          <h1 className="line-mask font-serif text-[clamp(4rem,13vw,12rem)] uppercase leading-[0.82] tracking-[-0.03em]">
            <span>
              Workshop<span className="text-accent">.</span>
            </span>
          </h1>
          <p className="fade-in max-w-xs text-lg leading-snug text-muted" style={{ ["--delay" as string]: "300ms" }}>
            Things I&apos;ve built for real use. Each one is set up as its own room.
          </p>
        </div>
      </header>

      <TailorsInstallation />
      <VerifyInstallation />
      <StorewiseInstallation />

      <section id="cafeteria" aria-labelledby="i-more" className="border-t border-ink bg-ivory">
        <div className="mx-auto grid max-w-frame grid-cols-1 gap-12 px-5 py-20 md:grid-cols-12 md:gap-6 md:px-10 md:py-28">
          <h2 id="i-more" className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted md:col-span-3">
            04 · Where it started
          </h2>
          <div className="reveal md:col-span-4">
            <p className="font-serif text-5xl leading-[0.95]">{cafeteria.name}</p>
            <p className="mt-5 text-lg leading-snug">{cafeteria.details?.text}</p>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              {cafeteria.role} · {cafeteria.stack} · {cafeteria.year}
            </p>
          </div>
          <div className="reveal md:col-span-4 md:col-start-9" style={{ ["--delay" as string]: "120ms" }}>
            <Image src="/work/oms.webp" alt="Cafeteria order system: order entry, menu and reports" width={848} height={627} sizes="(min-width: 768px) 30vw, 90vw" className="w-full border border-ink/10 shadow-[0_24px_48px_-28px_rgba(0,0,0,0.4)]" />
          </div>
        </div>
      </section>

      <section className="bg-[#121110] text-[#efe6d2]">
        <Link href="/experiments" className="group mx-auto flex max-w-frame items-end justify-between gap-6 px-5 py-16 md:px-10 md:py-24">
          <span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#efe6d2]/50">Next room</span>
            <span className="mt-3 block font-serif text-[clamp(2.75rem,8vw,7rem)] uppercase leading-[0.85] transition-colors group-hover:text-accent">
              Laboratory
            </span>
          </span>
          <ArrowUpRight size={40} strokeWidth={1} className="mb-3 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
        </Link>
      </section>
    </>
  );
}
