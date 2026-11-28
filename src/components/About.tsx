import { education, training } from "@/content/site";
import SectionLabel from "./SectionLabel";

export default function About() {
  return (
    <section aria-labelledby="about-title" className="mx-auto max-w-frame px-5 pb-24 pt-32 md:px-10 md:pb-36 md:pt-44">
      <SectionLabel index="01" className="fade-in">
        About
      </SectionLabel>

      <h1
        id="about-title"
        className="fade-in mt-8 max-w-[20ch] font-serif text-[clamp(2.6rem,6vw,5.75rem)] leading-[0.98] tracking-[-0.02em] md:mt-10"
        style={{ ["--delay" as string]: "120ms" }}
      >
        Working software and software that fits the room are <em className="text-accent">not the same thing</em>.
      </h1>

      <div className="mt-14 grid grid-cols-1 gap-14 md:mt-20 md:grid-cols-12 md:gap-6">
        <div className="fade-in space-y-6 text-[17px] leading-relaxed md:col-span-6 md:text-lg" style={{ ["--delay" as string]: "260ms" }}>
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
        </div>

        <aside aria-label="Education and training" className="reveal md:col-span-5 md:col-start-8" style={{ ["--delay" as string]: "120ms" }}>
          <div className="border-t border-ink pt-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Education</p>
            <p className="mt-4 font-serif text-3xl leading-tight">{education.school}</p>
            <p className="mt-1 text-[15px]">{education.degree}</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              {education.period} · {education.detail}
            </p>
          </div>

          <div className="mt-10 border-t border-line pt-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Training &amp; recognition</p>
            <ul className="mt-3">
              {training.map((t) => (
                <li key={t.name} className="grid grid-cols-[1fr_auto] gap-4 border-b border-line py-3 text-[15px] last:border-0">
                  <span>
                    {t.name}
                    <span className="block text-sm text-muted">{t.by}</span>
                  </span>
                  <span className="font-mono text-[11px] text-muted">{t.year}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
