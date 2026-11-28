import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import CaseNav from "@/components/CaseNav";
import JsonLd from "@/components/JsonLd";
import SectionLabel from "@/components/SectionLabel";
import { pages, verify } from "@/content/site";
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

      <header className="mx-auto max-w-frame px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-36">
        <Link href="/work" className="fade-in mb-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted hover:text-ink">
          <ArrowLeft size={14} strokeWidth={1.5} /> All work
        </Link>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-7">
            <div className="fade-in flex flex-wrap items-baseline gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              <span className="text-accent">02</span>
              <span>{verify.kicker}</span>
            </div>
            <h1 className="line-mask mt-6 font-serif text-[clamp(3.5rem,10vw,9rem)] leading-[0.85] tracking-[-0.03em]">
              <span>{verify.name}</span>
            </h1>
            <p className="fade-in mt-6 max-w-xl font-serif text-[clamp(1.6rem,3vw,2.5rem)] italic leading-[1.1]" style={{ ["--delay" as string]: "300ms" }}>
              {verify.headline}
            </p>
            <p className="fade-in mt-8 max-w-lg text-lg leading-snug text-muted" style={{ ["--delay" as string]: "400ms" }}>
              {verify.summary}
            </p>
          </div>

          <div className="fade-in md:col-span-4 md:col-start-9" style={{ ["--delay" as string]: "300ms" }}>
            <div className="relative overflow-hidden border border-line bg-paper p-6">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                <span>App icon</span>
                <span className="inline-flex items-center gap-2 text-accent">
                  <span className="pulse-dot relative h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                  In development
                </span>
              </div>
              <Image
                src="/work/finot-mark.webp"
                alt="Finot Verify app icon"
                width={480}
                height={480}
                priority
                sizes="(min-width: 768px) 25vw, 70vw"
                className="mx-auto my-8 w-[62%] rounded-[22%] shadow-[0_30px_60px_-25px_rgba(23,58,43,0.6)]"
              />
            </div>
            <dl className="mt-6 border-b border-line">
              {verify.meta.map((m) => (
                <div key={m.label} className="grid grid-cols-[7.5rem_1fr] gap-4 border-t border-line py-3 text-sm">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{m.label}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <p role="note" className="fade-in mt-14 flex items-start gap-3 border-y border-accent/40 py-4 text-[15px]" style={{ ["--delay" as string]: "500ms" }}>
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
          {verify.status}
        </p>
      </header>

      <div className="mx-auto max-w-frame px-5 pb-24 md:px-10 md:pb-32">
        <section aria-labelledby="verify-story" className="border-t border-ink pt-8 md:pt-10">
          <SectionLabel index="01" className="reveal">
            The idea
          </SectionLabel>
          <h2 id="verify-story" className="sr-only">
            The idea
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
            {verify.story.map((s, i) => (
              <section key={s.label} className="reveal border-t border-line pt-5" style={{ ["--delay" as string]: `${i * 80}ms` }}>
                <h3 className="font-serif text-3xl leading-tight">{s.label}</h3>
                <p className="mt-4 text-[17px] leading-relaxed text-muted">{s.text}</p>
              </section>
            ))}
          </div>
        </section>

        <section aria-labelledby="verify-now" className="mt-24 grid grid-cols-1 gap-10 border-t border-ink pt-8 md:mt-32 md:grid-cols-12 md:gap-6 md:pt-10">
          <div className="reveal md:col-span-4">
            <SectionLabel index="02">Right now</SectionLabel>
            <h2 id="verify-now" className="mt-6 font-serif text-[clamp(2.25rem,4vw,3.5rem)] leading-[0.95] tracking-[-0.015em]">
              Still <em className="text-accent">building</em>.
            </h2>
          </div>
          <div className="reveal md:col-span-7 md:col-start-6" style={{ ["--delay" as string]: "100ms" }}>
            <p className="text-lg leading-relaxed">{verify.current.intro}</p>
            <ul className="mt-6 border-b border-line">
              {verify.current.items.map((item, i) => (
                <li key={item} className="grid grid-cols-[2.5rem_1fr] border-t border-line py-4 text-[15px]">
                  <span className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">There are no public screenshots yet. They&apos;ll be added here once the app is ready to show.</p>
          </div>
        </section>
      </div>

      <CaseNav
        prev={{ label: "Previous project", title: "Tailors", href: "/work/tailors" }}
        next={{ label: "Back to", title: "All work", href: "/work" }}
      />
    </>
  );
}
