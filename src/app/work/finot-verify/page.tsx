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

      <section aria-labelledby="verify-title" className="group relative overflow-hidden bg-[#0e2219] text-[#efe6d2]">
        {/* gold registration marks, like a document under inspection */}
        <div aria-hidden className="pointer-events-none absolute inset-6 border border-[#e0a54a]/10 md:inset-10" />
        <div className="relative mx-auto max-w-frame px-5 pb-24 pt-28 md:px-10 md:pb-32 md:pt-36">
          <Link href="/work" className="fade-in mb-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#efe6d2]/65 hover:text-[#efe6d2]">
            <ArrowLeft size={14} strokeWidth={1.5} /> Workshop
          </Link>

          <p className="fade-in flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#e0a54a]">
            <span className="pulse-dot relative h-1.5 w-1.5 rounded-full bg-[#e0a54a]" aria-hidden />
            In development · not launched
          </p>
          <h1 className="line-mask mt-6 font-serif text-[clamp(3.75rem,12vw,11rem)] leading-[0.82] tracking-[-0.03em]">
            <span>Finot Verify</span>
          </h1>

          <div className="mt-14 grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-5">
              <p className="fade-in text-xl leading-snug md:text-2xl" style={{ ["--delay" as string]: "250ms" }}>
                {verifyShort.line}
              </p>
              <p className="fade-in mt-6 text-base text-[#efe6d2]/65" style={{ ["--delay" as string]: "320ms" }}>
                {verifyShort.note}
              </p>
              <p className="fade-in mt-8 font-mono text-[10px] uppercase tracking-[0.18em] text-[#efe6d2]/50" style={{ ["--delay" as string]: "380ms" }}>
                Co-founder, product &amp; engineering · Flutter · FastAPI · Android &amp; iOS
              </p>
            </div>

            {/* How it's meant to work */}
            <ol className="fade-in lg:col-span-6 lg:col-start-7" style={{ ["--delay" as string]: "300ms" }} aria-label="How it's meant to work">
              {verifyShort.steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-[#efe6d2]/15 py-6 last:border-b">
                  <span className="font-mono text-[11px] text-[#e0a54a]">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-serif text-3xl leading-tight md:text-4xl">{s.title}</span>
                    <span className="mt-1 block text-sm text-[#efe6d2]/60">{s.note}</span>
                  </span>
                </li>
              ))}
              <li className="flex items-center gap-4 pt-6">
                <Image src="/work/finot-mark.webp" alt="Finot Verify app icon" width={480} height={480} priority sizes="64px" className="w-14 rounded-[22%]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#efe6d2]/50">Concept · screens once it ships</span>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <NextLink next={{ href: "/work/tailors", title: "Tailors" }} />
    </>
  );
}
