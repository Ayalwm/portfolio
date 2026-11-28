import { education, tools, training } from "@/content/site";
import SectionLabel from "./SectionLabel";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-frame px-5 py-24 md:px-10 md:py-36">
      <SectionLabel index="03" className="reveal">
        About
      </SectionLabel>

      <h2
        id="about-title"
        className="reveal mt-8 max-w-[18ch] font-serif text-[clamp(2.25rem,5.4vw,5rem)] leading-[1.02] tracking-[-0.015em] md:mt-10"
      >
        I&apos;m drawn to building things that <em className="text-accent">solve real problems</em>.
      </h2>

      <div className="mt-14 grid grid-cols-1 gap-14 md:mt-20 md:grid-cols-12 md:gap-6">
        <div className="reveal space-y-5 text-lg leading-relaxed md:col-span-6 md:text-xl">
          <p>
            I&apos;m Ayalnesh Worku Belete, though most people call me Ayal. My journey started with software engineering, but my curiosity has grown beyond writing code into
            understanding products, systems, people, and the decisions that make ideas work.
          </p>
          <p className="text-muted">
            I learned that early. With two classmates I built an order system for our university staff cafeteria,
            around how the place really ran: the cashier prints a slip, and the waiters follow the paper, not an app.
            It taught me that working software and software that fits the room are not the same thing. Two years
            later the library cafeteria bought it.
          </p>
          <p className="text-muted">
            Since then I&apos;ve worked remotely with a team in India, built payment verification at a local startup,
            and co-founded Finot Technologies with those same two classmates. These days I spend most of my time on
            Flutter, NestJS and PostgreSQL, and on the product decisions around them.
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

      {/* Tools I use most, as a slow ticker */}
      <div className="reveal mt-20 overflow-hidden border-y border-line py-5 md:mt-28" aria-label="Tools I use most">
        <ul className="marquee flex w-max gap-12 font-serif text-3xl italic text-muted md:text-5xl">
          {[...tools, ...tools].map((tool, i) => (
            <li key={`${tool}-${i}`} aria-hidden={i >= tools.length} className="flex items-center gap-12 whitespace-nowrap">
              {tool}
              <span className="text-base not-italic text-accent">✶</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
