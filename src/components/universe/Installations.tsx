import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Garment, MeasurementSheet, TapeMeasure } from "./Craft";

function Cta({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
        light ? "bg-[#efe6d2] text-ink hover:bg-white" : "bg-ink text-ivory hover:bg-accent"
      }`}
    >
      {children}
      <ArrowUpRight size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}

/* 01 — Tailors: a tailoring desk */
export function TailorsInstallation() {
  return (
    <section aria-labelledby="i-tailors" className="group relative overflow-hidden bg-forest text-[#efe6d2]">
      <div className="mx-auto grid max-w-frame grid-cols-1 items-center gap-14 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12 lg:gap-6">
        <div className="reveal lg:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#efe6d2]/60">01 · Flagship · Released</p>
          <h2 id="i-tailors" className="mt-6 font-serif text-[clamp(4rem,10vw,8.5rem)] leading-[0.82] tracking-[-0.03em]">
            Tailors
          </h2>
          <p className="mt-6 max-w-md text-xl leading-snug">
            Orders, measurements, sewing progress, payments and staff for tailoring shops. Offline-first, multi-tenant, in Amharic and English.
          </p>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[#efe6d2]/60">Flutter · NestJS · PostgreSQL · Google Play</p>
          <div className="mt-8">
            <Cta href="/work/tailors" light>
              Enter the workshop
            </Cta>
          </div>
        </div>

        {/* The desk */}
        <div className="reveal relative h-[30rem] lg:col-span-7 lg:h-[36rem]" style={{ ["--delay" as string]: "120ms" }} aria-hidden>
          <TapeMeasure className="absolute left-[-10%] top-[8%] w-[80%] -rotate-[8deg] transition-transform duration-1000 ease-out group-hover:-rotate-[5deg]" />
          <Garment className="absolute left-[2%] top-[20%] h-[70%] opacity-80 transition-transform duration-1000 ease-out group-hover:-translate-x-2" />
          <MeasurementSheet className="absolute bottom-[4%] left-[24%] w-56 -rotate-[4deg] transition-transform duration-1000 ease-out group-hover:-rotate-[1deg] md:w-64" />
          <div className="absolute right-[4%] top-[2%] w-44 rotate-[5deg] transition-transform duration-1000 ease-out group-hover:rotate-[2deg] group-hover:-translate-y-2 md:w-56">
            <div className="rounded-[1.6rem] bg-ink p-[5px] shadow-[0_40px_70px_-25px_rgba(0,0,0,0.7)]">
              <div className="relative aspect-[9/16] overflow-hidden rounded-[1.3rem] bg-white">
                <Image src="/work/tailors-home.webp" alt="" fill sizes="224px" className="object-cover object-top" />
              </div>
            </div>
          </div>
          <p className="absolute bottom-0 right-[4%] font-mono text-[9px] uppercase tracking-[0.18em] text-[#efe6d2]/50">Illustration + real app screen</p>
        </div>
      </div>
    </section>
  );
}

/* 02 — Finot Verify: a receipt under the scanner */
export function VerifyInstallation() {
  return (
    <section aria-labelledby="i-verify" className="group relative overflow-hidden bg-[#0e2219] text-[#efe6d2]">
      <div className="mx-auto grid max-w-frame grid-cols-1 items-center gap-14 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12 lg:gap-6">
        <div className="reveal relative order-2 flex justify-center lg:order-1 lg:col-span-6" aria-hidden>
          <div className="relative w-72 bg-[#f6f0e2] p-6 font-mono text-[11px] text-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] md:w-80">
            <p className="text-center text-[10px] uppercase tracking-[0.25em]">Receipt</p>
            <div className="my-4 border-t border-dashed border-ink/40" />
            {[
              ["Ref", "FT··········"],
              ["From", "··········"],
              ["To", "Shop"],
              ["Amount", "···· ETB"],
              ["Date", "··/··/····"],
            ].map(([k, v]) => (
              <p key={k} className="flex justify-between py-1">
                <span className="text-ink/60">{k}</span>
                <span>{v}</span>
              </p>
            ))}
            <div className="my-4 border-t border-dashed border-ink/40" />
            <p className="text-center text-[10px] uppercase tracking-[0.2em] text-ink/50">Checked against the bank&apos;s own page</p>
            <p className="mt-2 text-center text-[8px] uppercase tracking-[0.2em] text-ink/40">Illustration</p>
            {/* scan line */}
            <span className="absolute inset-x-0 top-0 h-px bg-[#e0a54a] shadow-[0_0_18px_4px_rgba(224,165,74,0.55)] transition-[top] duration-[1600ms] ease-in-out group-hover:top-full" />
            <Image src="/work/finot-mark.webp" alt="" width={120} height={120} className="absolute -right-8 -top-8 w-16 rotate-6 rounded-[22%] shadow-xl" />
          </div>
        </div>
        <div className="reveal order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#e0a54a]">
            <span className="pulse-dot relative h-1.5 w-1.5 rounded-full bg-[#e0a54a]" aria-hidden />
            02 · In development · not launched
          </p>
          <h2 id="i-verify" className="mt-6 font-serif text-[clamp(3.5rem,8vw,7rem)] leading-[0.85] tracking-[-0.03em]">
            Finot Verify
          </h2>
          <p className="mt-6 max-w-md text-xl leading-snug">Checks an Ethiopian bank or wallet payment against the bank&apos;s own receipt, before the goods leave the shop.</p>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[#efe6d2]/60">Flutter · FastAPI · Hover the receipt</p>
          <div className="mt-8">
            <Cta href="/work/finot-verify" light>
              See the concept
            </Cta>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 03 — Storewise: an error finds its way to the team */
export function StorewiseInstallation() {
  return (
    <section aria-labelledby="i-storewise" id="storewise" className="relative bg-ivory text-ink">
      <div className="mx-auto grid max-w-frame grid-cols-1 items-center gap-14 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12 lg:gap-6">
        <div className="reveal lg:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">03 · Simtrak Solutions · Oct 2024 — Nov 2025</p>
          <h2 id="i-storewise" className="mt-6 font-serif text-[clamp(3.5rem,8vw,7rem)] leading-[0.85] tracking-[-0.03em]">
            Storewise
          </h2>
          <p className="mt-6 max-w-md text-xl leading-snug">
            A remote, part-time internship with Simtrak&apos;s team in India on their B2B platform. I built error reporting across the React/Next.js and FastAPI code, plus features, API work and fixes.
          </p>
          <a href="https://storewise.in/" target="_blank" rel="noopener noreferrer" className="link-draw mt-8 inline-flex items-center gap-1.5 pb-0.5 text-sm">
            storewise.in <ArrowUpRight size={14} strokeWidth={1.5} />
          </a>
        </div>
        <div className="reveal lg:col-span-6 lg:col-start-7" style={{ ["--delay" as string]: "120ms" }}>
          <div className="border border-line bg-paper p-5 md:p-8">
            <div className="overflow-hidden border border-ink/10 bg-white">
              <div className="flex items-center gap-2 border-b border-ink/10 bg-ivory px-3 py-2 font-mono text-[10px] text-muted">
                <span className="flex gap-1" aria-hidden>
                  <span className="h-2 w-2 rounded-full bg-ink/20" />
                  <span className="h-2 w-2 rounded-full bg-ink/20" />
                  <span className="h-2 w-2 rounded-full bg-ink/20" />
                </span>
                storewise.in
              </div>
              <Image src="/work/storewise.webp" alt="Storewise website" width={1600} height={846} sizes="(min-width: 1024px) 45vw, 90vw" className="w-full" />
            </div>
            {/* the error-reporting path */}
            <div className="mt-8 grid grid-cols-[auto_1fr_auto] items-center gap-4 font-mono text-[10px] uppercase tracking-[0.14em]" aria-label="Errors from the frontend and backend travel by webhook to the team's Mattermost channel">
              <div className="space-y-1.5">
                <p className="border border-ink/25 bg-ivory px-2.5 py-1.5">Next.js</p>
                <p className="border border-ink/25 bg-ivory px-2.5 py-1.5">FastAPI</p>
              </div>
              <div className="relative h-px bg-ink/25" aria-hidden>
                <span className="err-travel absolute -top-[3px] h-[7px] w-[7px] -translate-x-1/2 rounded-full bg-accent" />
                <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] text-muted">webhook</span>
              </div>
              <p className="bg-ink px-2.5 py-1.5 text-ivory">Mattermost</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
