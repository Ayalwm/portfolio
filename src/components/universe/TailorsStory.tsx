import { tailorsCase } from "@/content/site";

/** The problem, said once, and who the app is for. Deliberately quiet. */
export function ProblemAndUsers() {
  return (
    <section aria-labelledby="problem-title" className="bg-ivory text-ink">
      <div className="mx-auto grid max-w-frame grid-cols-1 gap-14 px-5 py-24 md:grid-cols-12 md:gap-6 md:px-10 md:py-32">
        <div className="reveal md:col-span-7">
          <h2 id="problem-title" className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            The problem
          </h2>
          <p className="mt-6 font-serif text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.15]">{tailorsCase.problem}</p>
        </div>
        <div className="reveal md:col-span-4 md:col-start-9 md:self-end" style={{ ["--delay" as string]: "120ms" }}>
          <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Who it&apos;s for</h3>
          <ul className="mt-5 space-y-3">
            {tailorsCase.users.map((u, i) => (
              <li
                key={u.who}
                className="flex items-baseline gap-4 border border-ink/15 bg-[#f6efe0] px-4 py-3"
                style={{ rotate: `${[-0.8, 0.6, -0.4][i]}deg` }}
              >
                <span className="w-16 shrink-0 font-serif text-2xl">{u.who}</span>
                <span className="text-sm text-muted">{u.what}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** The one loop the first version had to get right, joined by a stitch line. */
export function TheLoop() {
  return (
    <section aria-labelledby="loop-title" className="bg-forest text-[#efe6d2]">
      <div className="mx-auto max-w-frame px-5 py-20 md:px-10 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="loop-title" className="font-serif text-[clamp(2.25rem,5vw,4rem)] leading-none">
            The loop
          </h2>
          <p className="max-w-sm text-sm text-[#efe6d2]/70">{tailorsCase.loopNote}</p>
        </div>
        <ol className="relative mt-14 grid grid-cols-1 gap-8 sm:grid-cols-5 sm:gap-4">
          <span aria-hidden className="absolute left-[7px] top-2 h-[calc(100%-1rem)] border-l border-dashed border-[#e0a54a]/60 sm:left-0 sm:right-0 sm:top-[7px] sm:h-auto sm:w-full sm:border-l-0 sm:border-t" />
          {tailorsCase.loop.map((s, i) => (
            <li key={s.step} className="reveal relative pl-8 sm:pl-0 sm:pt-8" style={{ ["--delay" as string]: `${i * 70}ms` }}>
              <span aria-hidden className="absolute left-0 top-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#e0a54a] bg-forest sm:top-0" />
              <span className="font-mono text-[10px] text-[#e0a54a]">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-1 font-serif text-3xl leading-none">{s.step}</p>
              <p className="mt-2 text-sm text-[#efe6d2]/65">{s.note}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Choices and what they cost, then what the pilot taught. */
export function TradeoffsAndLessons() {
  return (
    <section aria-labelledby="tradeoffs-title" className="relative overflow-hidden bg-kraft text-ink">
      <div aria-hidden className="pattern-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto grid max-w-frame grid-cols-1 gap-16 px-5 py-24 md:grid-cols-12 md:gap-6 md:px-10 md:py-32">
        <div className="md:col-span-7">
          <h2 id="tradeoffs-title" className="font-serif text-[clamp(2.25rem,5vw,4rem)] leading-none">
            Trade-offs
          </h2>
          <dl className="mt-10 border-t-2 border-ink">
            {tailorsCase.tradeoffs.map((t) => (
              <div key={t.choice} className="reveal grid grid-cols-1 gap-1 border-b border-ink/25 py-5 sm:grid-cols-[14rem_1fr] sm:gap-6">
                <dt className="font-serif text-2xl leading-tight">{t.choice}</dt>
                <dd className="text-base text-ink/70">{t.cost}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="md:col-span-4 md:col-start-9">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#b3361a]">What the pilot taught</h2>
          <div className="mt-8 space-y-8">
            {tailorsCase.lessons.map((l) => (
              <div key={l.title} className="reveal border-l-2 border-[#b3361a] pl-5">
                <h3 className="font-serif text-3xl leading-tight">{l.title}</h3>
                <p className="mt-2 text-base text-ink/70">{l.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
