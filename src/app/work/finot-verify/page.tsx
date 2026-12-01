import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import NextLink from "@/components/NextLink";
import { pages, verifyShort } from "@/content/site";
import { absoluteUrl, breadcrumbs, pageMetadata, personRef } from "@/lib/seo";

export const metadata = pageMetadata("verify", { ogType: "article" });

export default function FinotVerifyPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@type": "WebPage",
            url: absoluteUrl(pages.verify.path),
            name: pages.verify.title,
            description: pages.verify.description,
            author: personRef,
            about: { "@type": "CreativeWork", name: "Finot Verify", creativeWorkStatus: "In development", creator: personRef },
          },
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Work", path: pages.work.path },
            { name: "Finot Verify", path: pages.verify.path },
          ]),
        ]}
      />

      <section aria-labelledby="verify-title" className="mx-auto max-w-frame px-5 pb-24 pt-28 md:px-10 md:pb-32 md:pt-36">
        <Link href="/work" className="fade-in mb-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted hover:text-ink">
          <ArrowLeft size={14} strokeWidth={1.5} /> All work
        </Link>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <p className="fade-in flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              <span className="pulse-dot relative h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
              In development · not launched
            </p>
            <h1 id="verify-title" className="line-mask mt-6 font-serif text-[clamp(3.5rem,10vw,8.5rem)] leading-[0.85] tracking-[-0.03em]">
              <span>Finot Verify</span>
            </h1>
            <p className="fade-in mt-8 max-w-md text-xl leading-snug" style={{ ["--delay" as string]: "250ms" }}>
              {verifyShort.line}
            </p>
            <p className="fade-in mt-6 max-w-md text-base text-muted" style={{ ["--delay" as string]: "350ms" }}>
              {verifyShort.note}
            </p>
            <p className="fade-in mt-8 font-mono text-[10px] uppercase tracking-[0.18em] text-muted" style={{ ["--delay" as string]: "400ms" }}>
              Co-founder, product &amp; engineering · Flutter · FastAPI
            </p>
          </div>

          <div className="fade-in lg:col-span-5 lg:col-start-8" style={{ ["--delay" as string]: "200ms" }}>
            <div className="border border-line bg-paper p-6 md:p-8">
              <div className="flex items-center gap-4">
                <Image src="/work/finot-mark.webp" alt="Finot Verify app icon" width={480} height={480} priority sizes="80px" className="w-16 rounded-[22%] md:w-20" />
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">How it&apos;s meant to work</p>
              </div>
              <ol className="mt-8 border-l border-ink/20">
                {verifyShort.steps.map((s, i) => (
                  <li key={s.title} className="relative pb-7 pl-6 last:pb-0">
                    <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border border-ink bg-paper" aria-hidden />
                    <span className="font-mono text-[10px] text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <p className="font-serif text-2xl leading-tight md:text-3xl">{s.title}</p>
                    <p className="mt-1 text-sm text-muted">{s.note}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-8 border-t border-line pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Concept · screens once it ships</p>
            </div>
          </div>
        </div>
      </section>

      <NextLink next={{ href: "/work/tailors", title: "Tailors" }} />
    </>
  );
}
