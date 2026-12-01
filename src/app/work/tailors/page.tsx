import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import NextLink from "@/components/NextLink";
import PhoneDemo from "@/components/PhoneDemo";
import { pages, tailors, tailorsShort } from "@/content/site";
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

      <section aria-labelledby="tailors-title" className="relative overflow-hidden bg-forest text-[#efe6d2]">
        <p aria-hidden className="pointer-events-none absolute -right-6 top-24 select-none font-serif text-[clamp(8rem,26vw,24rem)] italic leading-none text-[#efe6d2]/[0.04]">
          ልኬት
        </p>
        <div className="relative mx-auto max-w-frame px-5 pb-20 pt-28 md:px-10 md:pb-28 md:pt-36">
          <Link href="/work" className="fade-in mb-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#efe6d2]/65 hover:text-[#efe6d2]">
            <ArrowLeft size={14} strokeWidth={1.5} /> All work
          </Link>

          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-6">
              <h1 id="tailors-title" className="line-mask font-serif text-[clamp(4rem,12vw,10rem)] leading-[0.82] tracking-[-0.03em]">
                <span>Tailors</span>
              </h1>
              <p className="fade-in mt-8 max-w-md text-xl leading-snug" style={{ ["--delay" as string]: "250ms" }}>
                {tailorsShort.line}
              </p>
              <dl className="fade-in mt-10 grid max-w-md grid-cols-2 gap-x-6 gap-y-4 border-t border-[#efe6d2]/15 pt-6 text-sm" style={{ ["--delay" as string]: "350ms" }}>
                {tailorsShort.facts.map((f) => (
                  <div key={f.k}>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#efe6d2]/60">{f.k}</dt>
                    <dd className="mt-1">{f.v}</dd>
                  </div>
                ))}
              </dl>
              <a
                href="https://tailors.finot.tech/privacy.html"
                target="_blank"
                rel="noopener noreferrer"
                className="link-draw fade-in mt-8 inline-flex items-center gap-1.5 pb-0.5 text-sm"
                style={{ ["--delay" as string]: "450ms" }}
              >
                Privacy &amp; support <ArrowUpRight size={14} strokeWidth={1.5} />
              </a>
            </div>

            <div className="fade-in lg:col-span-5 lg:col-start-8" style={{ ["--delay" as string]: "200ms" }}>
              <PhoneDemo screens={tailors.screens} label="Tailors app screens" />
            </div>
          </div>

          <div className="mt-24 grid grid-cols-1 gap-10 border-t border-[#efe6d2]/15 pt-10 md:grid-cols-3 md:gap-8">
            {tailorsShort.notes.map((n, i) => (
              <div key={n.title} className="reveal" style={{ ["--delay" as string]: `${i * 80}ms` }}>
                <h2 className="font-serif text-3xl leading-tight">{n.title}</h2>
                <p className="mt-3 text-base leading-relaxed text-[#efe6d2]/70">{n.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NextLink next={{ href: "/work/finot-verify", title: "Finot Verify" }} />
    </>
  );
}
