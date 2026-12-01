import Image from "next/image";
import { education, portrait, training } from "@/content/site";
import SectionLabel from "./SectionLabel";

export default function About() {
  return (
    <section aria-labelledby="about-title" className="mx-auto max-w-frame px-5 pb-24 pt-32 md:px-10 md:pb-32 md:pt-44">
      <SectionLabel className="fade-in">About</SectionLabel>

      <h1
        id="about-title"
        className="fade-in mt-8 max-w-[20ch] font-serif text-[clamp(2.6rem,6vw,5.75rem)] leading-[0.98] tracking-[-0.02em] md:mt-10"
        style={{ ["--delay" as string]: "120ms" }}
      >
        Working software and software that fits the room are <em className="text-accent">not the same thing</em>.
      </h1>

      {/* Photo + story */}
      <div className="mt-16 grid grid-cols-1 gap-12 md:mt-24 md:grid-cols-12 md:gap-6">
        <figure className="fade-in md:col-span-5" style={{ ["--delay" as string]: "220ms" }}>
          <div className="md:sticky md:top-28">
            <div className="overflow-hidden bg-paper">
              <Image
                src={portrait.src}
                alt={portrait.alt}
                width={portrait.width}
                height={portrait.height}
                priority
                sizes="(min-width: 768px) 38vw, 100vw"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              <span>Ayalnesh Worku Belete</span>
              <span>Bahir Dar, Ethiopia</span>
            </figcaption>
          </div>
        </figure>

        <div className="fade-in space-y-6 text-[17px] leading-relaxed md:col-span-6 md:col-start-7 md:text-lg" style={{ ["--delay" as string]: "320ms" }}>
          <p className="text-xl leading-snug md:text-2xl">
            I&apos;m Ayalnesh Worku Belete, Ayal to most people: a software engineer in Bahir Dar, Ethiopia, and a
            co-founder of Finot Technologies.
          </p>
          <p className="text-muted">
            I learned the line above before I graduated. With two classmates I built an order system for our
            university staff cafeteria, shaped around how the place really ran: the cashier prints a slip, and the
            waiters follow the paper, not an app. It ran for two years, and then the library cafeteria bought it.
          </p>
          <p className="text-muted">
            Alongside my degree I worked remotely with Simtrak Solutions&apos; team in India on Storewise, then at
            Bekur Technologies in Bahir Dar on payment verification and mobile screens. Both meant working inside
            someone else&apos;s product, with someone else&apos;s codebase and users.
          </p>
          <p className="text-muted">
            In August 2026 I co-founded Finot Technologies with the same two classmates. Now I build products end to
            end, from the data model and API to the Flutter app, the store listing and the conversations with the
            shop that uses it. My curiosity has grown past writing code, into products, systems, people and the
            decisions that make an idea work.
          </p>

          {/* Education + training */}
          <div className="grid grid-cols-1 gap-10 pt-10 xl:grid-cols-2 xl:gap-8">
            <div className="border-t border-ink pt-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Education</p>
              <p className="mt-4 font-serif text-3xl leading-tight">{education.school}</p>
              <p className="mt-1 text-base">{education.degree}</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                {education.period} · {education.detail}
              </p>
            </div>
            <div className="border-t border-ink pt-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Training &amp; recognition</p>
              <ul className="mt-3">
                {training.map((t) => (
                  <li key={t.name} className="grid grid-cols-[1fr_auto] gap-4 border-b border-line py-3 text-base last:border-0">
                    <span>
                      {t.name}
                      <span className="block text-sm text-muted">{t.by}</span>
                    </span>
                    <span className="font-mono text-[11px] text-muted">{t.year}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
