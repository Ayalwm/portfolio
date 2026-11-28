import CaseNav from "@/components/CaseNav";
import JsonLd from "@/components/JsonLd";
import SectionLabel from "@/components/SectionLabel";
import TailorsHero from "@/components/TailorsHero";
import { pages, tailors, tailorsDeep } from "@/content/site";
import { absoluteUrl, breadcrumbs, pageMetadata, personRef } from "@/lib/seo";

export const metadata = pageMetadata("tailors", { ogType: "article" });

// Roles & PINs get their own section below, so they are left out of the decisions list.
const decisions = tailors.decisions.filter((d) => d.title !== "Roles and PINs");

function Block({ index, label, title, id, children }: { index: string; label: string; title: React.ReactNode; id: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid grid-cols-1 gap-10 border-t border-ink pt-8 md:grid-cols-12 md:gap-6 md:pt-10">
      <div className="reveal md:col-span-4">
        <SectionLabel index={index}>{label}</SectionLabel>
        <h2 id={id} className="mt-6 font-serif text-[clamp(2.25rem,4vw,3.5rem)] leading-[0.95] tracking-[-0.015em]">
          {title}
        </h2>
      </div>
      <div className="reveal md:col-span-7 md:col-start-6" style={{ ["--delay" as string]: "100ms" }}>
        {children}
      </div>
    </section>
  );
}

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
            description: tailors.summary,
            inLanguage: ["en", "am"],
            offers: { "@type": "Offer", price: "0", priceCurrency: "ETB" },
            publisher: { "@type": "Organization", name: "Finot Technologies", url: "https://finot.tech" },
            creator: personRef,
          },
          {
            "@type": "WebPage",
            url: absoluteUrl(pages.tailors.path),
            name: pages.tailors.title,
            description: pages.tailors.description,
            author: personRef,
          },
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Work", path: pages.work.path },
            { name: "Tailors", path: pages.tailors.path },
          ]),
        ]}
      />

      <TailorsHero />

      <div className="mx-auto max-w-frame space-y-24 px-5 py-24 md:space-y-32 md:px-10 md:py-32">
        <Block index="01" label="Architecture" id="architecture" title={<>One app, one API, <em>one shop at a time</em>.</>}>
          <p className="text-lg leading-relaxed">{tailorsDeep.architecture.intro}</p>
          <ol className="mt-8 border-b border-line">
            {tailorsDeep.architecture.layers.map((layer, i) => (
              <li key={layer.name} className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-line py-5 sm:grid-cols-[2.5rem_11rem_1fr]">
                <span className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-serif text-2xl leading-tight">{layer.name}</span>
                <span className="col-start-2 text-[15px] leading-relaxed text-muted sm:col-start-auto">{layer.note}</span>
              </li>
            ))}
          </ol>
        </Block>

        <Block index="02" label="Sync & data integrity" id="decisions" title={<>Offline first, <em>never twice</em>.</>}>
          <dl>
            {decisions.map((d) => (
              <div key={d.title} className="grid grid-cols-1 gap-2 border-t border-line py-6 first:border-t-0 first:pt-0 sm:grid-cols-[12rem_1fr] sm:gap-6">
                <dt className="font-serif text-2xl leading-tight">{d.title}</dt>
                <dd className="text-[15px] leading-relaxed text-muted">{d.text}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block index="03" label="Authentication & roles" id="auth" title={<>Everyone signs in <em>as themselves</em>.</>}>
          <ul className="space-y-5">
            {tailorsDeep.auth.map((line) => (
              <li key={line} className="grid grid-cols-[1.25rem_1fr] text-[17px] leading-relaxed">
                <span className="text-accent" aria-hidden>
                  —
                </span>
                {line}
              </li>
            ))}
          </ul>
        </Block>

        <Block index="04" label="Stack" id="stack" title={<>What it&apos;s <em>built with</em>.</>}>
          <dl className="border-b border-line">
            {[
              ["Mobile", "Flutter (Dart), Android first"],
              ["API", "NestJS, JWT, role guards, rate limiting"],
              ["Data", "PostgreSQL"],
              ["Files", "Local disk or S3-compatible storage for photos"],
              ["Deploy", "Docker"],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-line py-3 text-[15px]">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block index="05" label="From the shop floor" id="pilot" title={<>What the pilot <em>changed</em>.</>}>
          <p className="text-lg leading-relaxed">
            We built Tailors alongside a working tailoring shop.{" "}
            {tailors.fromTheShop.intro}
          </p>
          <ul className="mt-8 border-b border-line">
            {tailors.fromTheShop.items.map((item, i) => (
              <li key={item} className="grid grid-cols-[2.5rem_1fr] border-t border-line py-4 text-[15px] leading-relaxed">
                <span className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</span>
                {item}
              </li>
            ))}
          </ul>
        </Block>

        <Block index="06" label="Lessons" id="lessons" title={<>What I&apos;d <em>keep doing</em>.</>}>
          <div className="space-y-8">
            {tailorsDeep.lessons.map((l) => (
              <div key={l.title}>
                <h3 className="font-serif text-2xl leading-tight md:text-3xl">{l.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{l.text}</p>
              </div>
            ))}
          </div>
        </Block>

        <p className="reveal flex items-start gap-3 border-t border-line pt-6 text-sm text-muted">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden />
          {tailors.status}
        </p>
      </div>

      <CaseNav
        prev={{ label: "All work", title: "Selected work", href: "/work" }}
        next={{ label: "Next project", title: "Finot Verify", href: "/work/finot-verify" }}
      />
    </>
  );
}
