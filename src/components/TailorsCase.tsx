import { ArrowUpRight } from "lucide-react";
import { tailors } from "@/content/site";
import Phone from "./Phone";

const cream = "text-[#efe6d2]";
const soft = "text-[#efe6d2]/65";
const rule = "border-[#efe6d2]/15";

function Label({ children }: { children: React.ReactNode }) {
  return <p className={`font-mono text-[10px] uppercase tracking-[0.2em] ${soft}`}>{children}</p>;
}

export default function TailorsCase() {
  return (
    <article id="tailors" aria-labelledby="tailors-title" className={`relative overflow-hidden bg-forest ${cream}`}>
      {/* Ghosted Amharic word for "measurement" as a quiet watermark */}
      <p aria-hidden className="pointer-events-none absolute -right-6 top-24 select-none font-serif text-[clamp(8rem,26vw,24rem)] italic leading-none text-[#efe6d2]/[0.04]">
        ልኬት
      </p>

      <div className="relative mx-auto max-w-frame px-5 pb-20 pt-16 md:px-10 md:pb-32 md:pt-24">
        {/* Header */}
        <div className="reveal grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-7">
            <div className={`flex items-baseline gap-4 font-mono text-[11px] uppercase tracking-[0.18em] ${soft}`}>
              <span className="text-[#e0a54a]">01</span>
              <span>{tailors.kicker}</span>
            </div>
            <h3 id="tailors-title" className="mt-6 font-serif text-[clamp(4rem,12vw,10.5rem)] leading-[0.82] tracking-[-0.03em]">
              {tailors.name}
            </h3>
            <p className="mt-6 max-w-xl font-serif text-[clamp(1.6rem,3vw,2.5rem)] italic leading-[1.1]">{tailors.headline}</p>
            <p className={`mt-8 max-w-lg text-lg leading-snug ${soft}`}>{tailors.summary}</p>
          </div>
          <div className="self-end md:col-span-4 md:col-start-9">
            <dl className={`border-b ${rule}`}>
              {tailors.meta.map((m) => (
                <div key={m.label} className={`grid grid-cols-[6.5rem_1fr] gap-4 border-t ${rule} py-3 text-sm`}>
                  <dt className={`font-mono text-[10px] uppercase tracking-[0.18em] ${soft}`}>{m.label}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-5 flex gap-6 text-sm">
              {tailors.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="link-draw inline-flex items-center gap-1.5 pb-0.5">
                    {l.label} <ArrowUpRight size={14} strokeWidth={1.5} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Screens: a horizontal filmstrip of real app screens */}
        <div className="reveal -mx-5 mt-16 md:-mx-10 md:mt-24 lg:mx-0" style={{ ["--delay" as string]: "100ms" }}>
          <ul
            className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:px-10 lg:grid lg:grid-cols-6 lg:gap-5 lg:overflow-visible lg:px-0"
            aria-label="Tailors app screens"
          >
            {tailors.screens.map((s, i) => (
              <li
                key={s.src}
                className={`group w-[58%] shrink-0 snap-center sm:w-[30%] lg:w-auto ${i % 2 === 1 ? "lg:translate-y-10" : ""}`}
              >
                <Phone
                  src={s.src}
                  alt={`Tailors app: ${s.caption}`}
                  sizes="(min-width: 1024px) 15vw, (min-width: 640px) 30vw, 58vw"
                  className="transition-transform duration-700 ease-out group-hover:-translate-y-2"
                />
                <p className={`mt-4 flex gap-2 text-[13px] leading-snug ${soft}`}>
                  <span className="font-mono text-[10px] text-[#e0a54a]">{String(i + 1).padStart(2, "0")}</span>
                  {s.caption}
                </p>
              </li>
            ))}
          </ul>
          <p className={`mt-3 px-5 font-mono text-[10px] uppercase tracking-[0.18em] md:px-10 lg:hidden ${soft}`}>Swipe for more screens →</p>
        </div>

        {/* Story */}
        <div className="mt-20 grid grid-cols-1 gap-10 sm:grid-cols-2 md:mt-32 lg:grid-cols-3 lg:gap-8">
          {tailors.story.map((s, i) => (
            <section key={s.label} className={`reveal border-t ${rule} pt-5`} style={{ ["--delay" as string]: `${i * 90}ms` }}>
              <Label>{s.label}</Label>
              <p className="mt-4 text-[17px] leading-relaxed">{s.text}</p>
            </section>
          ))}
        </div>

        {/* Workflow */}
        <section className="reveal mt-20 md:mt-28" aria-labelledby="tailors-flow">
          <h4 id="tailors-flow" className="font-serif text-[clamp(2rem,4vw,3.25rem)] leading-none">
            From the counter to pickup<span className="text-[#e0a54a]">.</span>
          </h4>
          <ol className="mt-10 grid grid-cols-1 gap-px overflow-hidden border border-[#efe6d2]/15 bg-[#efe6d2]/15 sm:grid-cols-2 lg:grid-cols-5 [&>li:last-child]:sm:col-span-2 [&>li:last-child]:lg:col-span-1">
            {tailors.workflow.map((w, i) => (
              <li key={w.step} className="bg-forest p-5 transition-colors duration-500 hover:bg-[#1d4535] md:p-6">
                <span className="font-mono text-[10px] text-[#e0a54a]">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3 font-serif text-3xl">{w.step}</p>
                <p className={`mt-3 text-sm leading-relaxed ${soft}`}>{w.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Engineering decisions + pilot changes */}
        <div className="mt-20 grid grid-cols-1 gap-14 md:mt-28 md:grid-cols-12 md:gap-6">
          <section className="reveal md:col-span-7" aria-labelledby="tailors-decisions">
            <Label>Engineering decisions</Label>
            <h4 id="tailors-decisions" className="sr-only">
              Engineering decisions
            </h4>
            <dl className="mt-4">
              {tailors.decisions.map((d) => (
                <div key={d.title} className={`grid grid-cols-1 gap-2 border-t ${rule} py-6 sm:grid-cols-[13rem_1fr] sm:gap-6`}>
                  <dt className="font-serif text-2xl leading-tight">{d.title}</dt>
                  <dd className={`text-[15px] leading-relaxed ${soft}`}>{d.text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <aside className="reveal md:col-span-4 md:col-start-9" aria-labelledby="tailors-pilot" style={{ ["--delay" as string]: "120ms" }}>
            <Label>From the shop floor</Label>
            <h4 id="tailors-pilot" className="mt-4 font-serif text-2xl leading-tight">
              {tailors.fromTheShop.intro}
            </h4>
            <ul className="mt-6 space-y-4">
              {tailors.fromTheShop.items.map((item) => (
                <li key={item} className={`grid grid-cols-[1.25rem_1fr] border-t ${rule} pt-4 text-[15px] leading-relaxed`}>
                  <span className="text-[#e0a54a]" aria-hidden>
                    —
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p className={`mt-10 border-t ${rule} pt-4 text-sm leading-relaxed ${soft}`}>
              <span className="mr-2 inline-block h-1.5 w-1.5 translate-y-[-2px] rounded-full bg-[#7fc49b]" aria-hidden />
              {tailors.status}
            </p>
          </aside>
        </div>
      </div>
    </article>
  );
}
