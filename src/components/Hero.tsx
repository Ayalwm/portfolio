import Image from "next/image";
import { intro, portrait, site } from "@/content/site";

const lines = [
  { text: "Software engineer", className: "" },
  { text: "Product builder", className: "italic md:pl-[7%] lg:pl-[12%]" },
  { text: "Always exploring", className: "md:pl-[3%]" },
];

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="mx-auto max-w-frame px-5 pt-28 md:px-10 md:pt-40">
      <h1 id="hero-title">
        <span className="fade-in mb-8 flex items-center gap-4 md:mb-10" style={{ ["--delay" as string]: "60ms" }}>
          <Image
            src={portrait.src}
            alt=""
            width={96}
            height={96}
            priority
            className="h-11 w-11 object-cover object-top md:h-12 md:w-12"
          />
          <span className="font-mono text-xs uppercase tracking-[0.2em]">{site.name}</span>
        </span>
        <span className="block whitespace-nowrap font-serif text-[9.4vw] uppercase leading-[0.88] tracking-[-0.02em] md:text-[clamp(3rem,8.6vw,9.5rem)] md:leading-[0.86]">
          {lines.map((line, i) => (
            <span key={line.text} className={`line-mask ${line.className}`}>
              <span style={{ ["--delay" as string]: `${120 + i * 110}ms` }}>
                {line.text}
                <span className="text-accent">.</span>
              </span>
            </span>
          ))}
        </span>
      </h1>

      <div className="fade-in mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-12" style={{ ["--delay" as string]: "550ms" }}>
        <p className="max-w-xl text-xl leading-snug md:col-span-7 md:text-2xl">{intro.line}</p>
        <p className="flex items-start gap-2.5 text-base text-muted md:col-span-4 md:col-start-9 md:self-end">
          <span className="pulse-dot relative mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
          <span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em]">Now · </span>
            {intro.now}
          </span>
        </p>
      </div>
    </section>
  );
}
