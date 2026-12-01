import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import NextLink from "@/components/NextLink";
import Engineering from "@/components/universe/Engineering";
import { ProblemAndUsers, TheLoop, TradeoffsAndLessons } from "@/components/universe/TailorsStory";
import TailorsWorkspace from "@/components/universe/TailorsWorkspace";
import { pages, tailorsShort } from "@/content/site";
import { absoluteUrl, breadcrumbs, pageMetadata, personRef } from "@/lib/seo";

export const metadata = pageMetadata("tailors", { ogType: "article" });

export default function TailorsPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@type": "SoftwareApplication",
            name: "Tailors",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Android",
            description: tailorsShort.line,
            inLanguage: ["en", "am"],
            publisher: { "@type": "Organization", name: "Finot Technologies", url: "https://finot.tech" },
            creator: personRef,
          },
          { "@type": "WebPage", url: absoluteUrl(pages.tailors.path), name: pages.tailors.title, description: pages.tailors.description, author: personRef },
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Work", path: pages.work.path },
            { name: "Tailors", path: pages.tailors.path },
          ]),
        ]}
      />

      <header className="relative overflow-hidden bg-forest text-[#efe6d2]">
        <p aria-hidden className="pointer-events-none absolute -right-6 bottom-[-0.2em] select-none font-serif text-[clamp(8rem,28vw,26rem)] italic leading-none text-[#efe6d2]/[0.05]">
          ልኬት
        </p>
        <div className="relative mx-auto max-w-frame px-5 pb-20 pt-28 md:px-10 md:pb-28 md:pt-36">
          <Link href="/work" className="fade-in mb-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#efe6d2]/65 hover:text-[#efe6d2]">
            <ArrowLeft size={14} strokeWidth={1.5} /> Workshop
          </Link>
          <h1 className="line-mask font-serif text-[clamp(4.5rem,16vw,15rem)] leading-[0.8] tracking-[-0.04em]">
            <span>Tailors</span>
          </h1>
          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-6">
            <p className="fade-in max-w-lg text-xl leading-snug md:col-span-6 md:text-2xl" style={{ ["--delay" as string]: "250ms" }}>
              {tailorsShort.line}
            </p>
            <dl className="fade-in grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#efe6d2]/15 pt-5 text-sm md:col-span-5 md:col-start-8" style={{ ["--delay" as string]: "350ms" }}>
              {tailorsShort.facts.map((f) => (
                <div key={f.k}>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#efe6d2]/60">{f.k}</dt>
                  <dd className="mt-1">{f.v}</dd>
                </div>
              ))}
              <div className="col-span-2">
                <a href="https://tailors.finot.tech/privacy.html" target="_blank" rel="noopener noreferrer" className="link-draw inline-flex items-center gap-1.5 pb-0.5">
                  Privacy &amp; support <ArrowUpRight size={14} strokeWidth={1.5} />
                </a>
              </div>
            </dl>
          </div>
        </div>
      </header>

      <ProblemAndUsers />
      <TheLoop />
      <TailorsWorkspace />
      <Engineering />
      <TradeoffsAndLessons />

      <NextLink next={{ href: "/work/finot-verify", title: "Finot Verify" }} />
    </>
  );
}
