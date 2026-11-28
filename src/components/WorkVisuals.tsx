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
  return (
    <div className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden border border-line bg-paper p-5 sm:aspect-[16/10] md:p-7 lg:aspect-[4/5] xl:aspect-[5/4]">
      <div className="flex items-start justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
        <span>Finot Verify</span>
        <span className="flex items-center gap-2">
          <span className="pulse-dot relative h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
          In development
        </span>
      </div>

      <div className="relative mx-auto w-[34%] min-w-[7rem] transition-transform duration-700 ease-out group-hover:-rotate-3 group-hover:scale-[1.03]">
        <Image
          src="/work/finot-mark.webp"
          alt="Finot Verify app icon"
          width={480}
          height={480}
          sizes="(min-width: 768px) 16vw, 34vw"
          className="rounded-[22%] shadow-[0_30px_60px_-25px_rgba(23,58,43,0.6)]"
        />
      </div>

      <div>
        <div className="mb-4 h-px w-full overflow-hidden bg-line" aria-hidden>
          <div className="h-px w-1/3 bg-ink transition-[width] duration-1000 ease-out group-hover:w-2/3" />
        </div>
        <p className="font-serif text-[clamp(2.5rem,6vw,5rem)] italic leading-none">Still building.</p>
      </div>
    </div>
  );
}

function FinotVisual() {
  return (
    <div className="relative flex aspect-[4/5] flex-col items-center justify-center overflow-hidden bg-navy sm:aspect-[16/10] lg:aspect-[4/5] xl:aspect-[5/4]">
      <p className="absolute left-5 top-5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50 md:left-7 md:top-7">
        Bahir Dar, Ethiopia
      </p>
      <p className="absolute right-5 top-5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50 md:right-7 md:top-7">
        Est. 2026
      </p>
      <Image
        src="/work/finot-logo.webp"
        alt="Finot Technologies logo"
        width={640}
        height={640}
        sizes="(min-width: 768px) 30vw, 70vw"
        className="w-[62%] max-w-sm transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between md:inset-x-7 md:bottom-7">
        <p className="font-serif text-2xl italic text-white/90 md:text-3xl">Three engineers.</p>
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">finot.tech</p>
      </div>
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
    <div className="relative overflow-hidden border border-line bg-paper px-4 pb-20 pt-6 sm:px-8 sm:pb-28 md:pt-8">
      <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Storewise — web app · Mattermost — dev channel</p>
      <BrowserFrame
        src="/work/storewise.webp"
        alt="Storewise website home page"
        url="storewise.in"
        width={1600}
        height={846}
        className="w-[88%] transition-transform duration-700 ease-out group-hover:-translate-y-2"
      />
      <BrowserFrame
        src="/work/mattermost.webp"
        alt="Error reports from the app posted automatically to the team's Mattermost channel"
        url="mattermost · dev notifications"
        width={1600}
        height={926}
        className="absolute bottom-6 right-4 w-[62%] transition-transform duration-700 ease-out group-hover:-translate-x-2 group-hover:-translate-y-3 sm:bottom-8 sm:right-8"
      />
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
      <div className="overflow-hidden border border-ink/10">
        <Image
          src="/work/oms.webp"
          alt="Screens from the cafeteria order system: order entry, menu and daily reports"
          width={848}
          height={627}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="w-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
        />
      </div>
      <p className="mt-4 font-serif text-xl italic leading-snug md:text-2xl">&ldquo;The waiters follow the paper, not an app.&rdquo;</p>
    </div>
  );
}

export type VisualKind = "tailors" | "verify" | "finot" | "storewise" | "cafeteria";

export default function WorkVisual({ visual }: { visual: VisualKind }) {
  switch (visual) {
    case "tailors":
      return <TailorsVisual />;
    case "verify":
      return <VerifyVisual />;
    case "finot":
      return <FinotVisual />;
    case "storewise":
      return <StorewiseVisual />;
    default:
      return <CafeteriaVisual />;
  }
}
