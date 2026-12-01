import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { experiments, glance, site, workList } from "@/content/site";

const pieces = [
  ...workList.map((w) => ({ name: w.name, what: w.line, status: w.status, cut: w.stack, href: w.href ?? `/work#${w.id}` })),
  { name: "Laboratory", what: `${experiments.length} experiments: prototypes, learning, practice.`, status: "Ongoing", cut: "Python · NestJS · React · Vue", href: "/experiments" },
];

/** The project index as a pattern's cutting list, then the envelope back: facts at a glance. */
export default function CuttingList() {
  return (
    <section aria-labelledby="cutting-title" className="bg-[#f6efe0] text-ink">
      <div className="mx-auto max-w-frame px-5 py-24 md:px-10 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-4">
          <h2 id="cutting-title" className="font-serif text-[clamp(2.75rem,7vw,6rem)] uppercase leading-[0.85] tracking-[-0.02em]">
            Cutting list
          </h2>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/60">Pieces in this pattern · {pieces.length}</p>
        </div>

        <ol>
          {pieces.map((p, i) => (
            <li key={p.name} className="border-b border-ink/25">
              <Link href={p.href} className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-x-4 gap-y-1 py-5 md:grid-cols-12 md:gap-x-6 md:py-6">
                <span className="font-mono text-[11px] text-[#b3361a] md:col-span-1">{String.fromCharCode(65 + i)}</span>
                <span className="font-serif text-3xl leading-none transition-transform duration-500 ease-out group-hover:translate-x-2 md:col-span-3 md:text-4xl">{p.name}</span>
                <ArrowUpRight size={18} strokeWidth={1.5} className="row-span-2 self-center text-ink/40 transition-colors group-hover:text-[#b3361a] md:order-last md:col-span-1 md:row-span-1 md:justify-self-end" />
                <span className="col-start-2 text-base text-ink/70 md:col-span-4 md:col-start-auto">{p.what}</span>
                <span className="col-start-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/60 md:col-span-3 md:col-start-auto">
                  {p.status} · {p.cut}
                </span>
              </Link>
            </li>
          ))}
        </ol>

        {/* envelope back: everything a recruiter needs in one look */}
        <div className="mt-20 grid grid-cols-1 gap-10 border-2 border-ink p-6 md:grid-cols-12 md:gap-6 md:p-10">
          <div className="md:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#b3361a]">At a glance</p>
            <p className="mt-4 font-serif text-4xl leading-[0.95] md:text-5xl">{site.name}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.cv} download className="inline-flex items-center gap-2 bg-ink px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#f6efe0] hover:bg-[#b3361a]">
                <Download size={13} strokeWidth={1.5} /> CV
              </a>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 border border-ink px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] hover:bg-ink hover:text-[#f6efe0]">
                Email
              </a>
            </div>
          </div>
          <dl className="md:col-span-7 md:col-start-6">
            {glance.map((g) => (
              <div key={g.k} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-ink/20 py-3 text-base first:pt-0 last:border-0">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/60">{g.k}</dt>
                <dd>{g.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
