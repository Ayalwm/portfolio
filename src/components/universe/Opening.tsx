import { site, statement } from "@/content/site";
import LocalTime from "../LocalTime";
import Lattice from "./Lattice";


const details = ["Software engineer", "Product builder", "Finot Technologies", "Bahir Dar, Ethiopia"];

export default function Opening() {
  return (
    <section aria-labelledby="opening-title" className="relative min-h-[100svh] overflow-hidden bg-[#121110] text-[#efe6d2]">
      {/* Architectural space: perspective floor lines + the lattice */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(239,230,210,0.07),transparent_60%)]" />
      <Lattice className="absolute inset-0 opacity-40 md:left-[38%] md:opacity-90" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-frame flex-col px-5 pb-8 pt-24 md:px-10 md:pb-10 md:pt-28">
        <h1 id="opening-title" className="mt-[16vh] md:mt-[14vh]">
          <span className="sr-only">{site.name}, software engineer and product builder</span>
          <span aria-hidden className="block font-serif text-[clamp(3.4rem,11vw,10.5rem)] uppercase leading-[0.84] tracking-[-0.03em]">
            <span className="line-mask">
              <span style={{ ["--delay" as string]: "150ms" }}>Ayalnesh</span>
            </span>
            <span className="line-mask">
              <span className="italic text-[#efe6d2]/90" style={{ ["--delay" as string]: "280ms" }}>
                Worku Belete<span className="not-italic text-accent">.</span>
              </span>
            </span>
          </span>
        </h1>

        <p className="fade-in mt-8 max-w-md text-xl leading-snug md:text-2xl" style={{ ["--delay" as string]: "600ms" }}>
          {statement}
        </p>

        <div className="mt-auto grid grid-cols-2 gap-x-6 gap-y-2 pt-16 font-mono text-[10px] uppercase tracking-[0.2em] text-[#efe6d2]/60 md:grid-cols-4">
          {details.map((d, i) => (
            <p key={d} className="fade-in border-t border-[#efe6d2]/15 pt-3" style={{ ["--delay" as string]: `${750 + i * 90}ms` }}>
              <span className="mr-2 text-[#efe6d2]/30">{String(i + 1).padStart(2, "0")}</span>
              {d}
            </p>
          ))}
        </div>

        <div className="fade-in mt-8 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#efe6d2]/50" style={{ ["--delay" as string]: "1150ms" }}>
          <a href="#system" className="group inline-flex items-center gap-3 hover:text-[#efe6d2]">
            <span className="relative block h-8 w-px overflow-hidden bg-[#efe6d2]/20">
              <span className="scroll-cue absolute inset-x-0 top-0 h-3 bg-accent" />
            </span>
            Enter
          </a>
          <span>
            Bahir Dar · <LocalTime />
          </span>
        </div>
      </div>
    </section>
  );
}
