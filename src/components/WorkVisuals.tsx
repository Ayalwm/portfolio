import Image from "next/image";
import Phone from "./Phone";

function TailorsVisual() {
  return (
    <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-forest sm:aspect-[16/10] lg:aspect-[4/5] xl:aspect-[5/4]">
      <p className="absolute left-5 top-5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#efe6d2]/70 md:left-7 md:top-7">Tailors — Android</p>
      <p aria-hidden className="absolute -bottom-[0.15em] right-4 select-none font-serif text-[clamp(5rem,14vw,12rem)] italic leading-none text-[#efe6d2]/[0.06]">
        ልኬት
      </p>
      <div className="relative flex w-full items-center justify-center gap-[3%] px-[10%]">
        <Phone
          src="/work/tailors-measurements.webp"
          alt="Tailors: entering measurements for a new order"
          sizes="(min-width: 1024px) 12vw, 28vw"
          className="w-[29%] translate-y-[8%] -rotate-[4deg] transition-transform duration-700 ease-out group-hover:-translate-x-[6%]"
        />
        <Phone
          src="/work/tailors-home.webp"
          alt="Tailors: the shop home screen"
          sizes="(min-width: 1024px) 14vw, 32vw"
          className="relative z-10 w-[33%] transition-transform duration-700 ease-out group-hover:-translate-y-[4%]"
        />
        <Phone
          src="/work/tailors-order-amharic.webp"
          alt="Tailors: an order shown in Amharic"
          sizes="(min-width: 1024px) 12vw, 28vw"
          className="w-[29%] translate-y-[8%] rotate-[4deg] transition-transform duration-700 ease-out group-hover:translate-x-[6%]"
        />
      </div>
    </div>
  );
}

function VerifyVisual() {
  const steps = [
    { n: "01", title: "The customer shares a receipt", note: "A Telebirr code, a CBE link, a reference number" },
    { n: "02", title: "The app opens the bank's own receipt page", note: "No other verifier sees the receipt" },
    { n: "03", title: "The shop sees whether it's real", note: "Before the goods leave the counter" },
  ];
  return (
    <div className="relative flex flex-col justify-between gap-8 overflow-hidden border border-line bg-paper p-5 md:p-8">
      <div className="flex items-start justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
        <span>How it&apos;s meant to work</span>
        <span className="flex items-center gap-2 text-accent">
          <span className="pulse-dot relative h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
          In development
        </span>
      </div>
      <div className="flex items-start gap-5 md:gap-8">
        <Image
          src="/work/finot-mark.webp"
          alt="Finot Verify app icon"
          width={480}
          height={480}
          sizes="96px"
          className="w-16 shrink-0 rounded-[22%] shadow-[0_20px_40px_-20px_rgba(23,58,43,0.6)] transition-transform duration-700 ease-out group-hover:-rotate-3 md:w-24"
        />
        <ol className="relative flex-1 border-l border-ink/20">
          {steps.map((s) => (
            <li key={s.n} className="relative pb-6 pl-6 last:pb-0">
              <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border border-ink bg-paper transition-colors duration-500 group-hover:bg-forest" aria-hidden />
              <span className="font-mono text-[10px] text-accent">{s.n}</span>
              <p className="font-serif text-2xl leading-tight md:text-3xl">{s.title}</p>
              <p className="mt-1 text-sm text-muted">{s.note}</p>
            </li>
          ))}
        </ol>
      </div>
      <p className="border-t border-line pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Concept, not a screenshot · screens come once it ships</p>
    </div>
  );
}

function BrowserFrame({ src, alt, url, width, height, className = "" }: { src: string; alt: string; url: string; width: number; height: number; className?: string }) {
  return (
    <figure className={`overflow-hidden border border-ink/15 bg-white shadow-[0_30px_60px_-25px_rgba(0,0,0,0.35)] ${className}`}>
      <div className="flex items-center gap-3 border-b border-ink/10 bg-ivory px-3 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-ink/20" />
          <span className="h-2 w-2 rounded-full bg-ink/20" />
          <span className="h-2 w-2 rounded-full bg-ink/20" />
        </span>
        <span className="truncate font-mono text-[10px] text-muted">{url}</span>
      </div>
      <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 1024px) 45vw, 90vw" className="w-full" />
    </figure>
  );
}

function StorewiseVisual() {
  return (
    <div className="relative overflow-hidden border border-line bg-paper p-4 sm:p-8">
      <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Storewise — Simtrak Solutions</p>
      <BrowserFrame
        src="/work/storewise.webp"
        alt="Storewise website home page"
        url="storewise.in"
        width={1600}
        height={846}
        className="transition-transform duration-700 ease-out group-hover:-translate-y-1"
      />
      <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em]">
        <div className="space-y-1.5">
          <p className="border border-ink/20 bg-ivory px-2.5 py-1.5">React / Next.js errors</p>
          <p className="border border-ink/20 bg-ivory px-2.5 py-1.5">FastAPI errors</p>
        </div>
        <span className="text-accent" aria-hidden>
          webhook →
        </span>
        <p className="border border-ink bg-ink px-2.5 py-1.5 text-ivory">Team&apos;s Mattermost channel</p>
      </div>
      <p className="mt-2 text-xs text-muted">The error reporting I built, as a diagram</p>
    </div>
  );
}

function CafeteriaVisual() {
  return (
    <div className="relative overflow-hidden border border-line bg-paper p-4 sm:p-8">
      <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
        <span>Cashier · Menu · Reports</span>
        <span>2024 — 2025</span>
      </div>
      <div className="mx-auto max-w-xl overflow-hidden border border-ink/10 shadow-[0_24px_48px_-28px_rgba(0,0,0,0.4)]">
        <Image
          src="/work/oms.webp"
          alt="Screens from the cafeteria order system: order entry, menu and daily reports"
          width={848}
          height={627}
          sizes="(min-width: 640px) 576px, 100vw"
          className="w-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
        />
      </div>
      <p className="mt-4 font-serif text-xl italic leading-snug md:text-2xl">&ldquo;The waiters follow the paper, not an app.&rdquo;</p>
    </div>
  );
}

export type VisualKind = "tailors" | "verify" | "storewise" | "cafeteria";

export default function WorkVisual({ visual }: { visual: VisualKind }) {
  switch (visual) {
    case "tailors":
      return <TailorsVisual />;
    case "verify":
      return <VerifyVisual />;
    case "storewise":
      return <StorewiseVisual />;
    default:
      return <CafeteriaVisual />;
  }
}
