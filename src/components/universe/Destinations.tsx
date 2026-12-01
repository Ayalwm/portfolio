import Link from "next/link";
import { destinations } from "@/content/site";

const dark = new Set(["#173a2b", "#1d1c1a", "#061e3f", "#c2410c"]);

/** Six environments as colour fields — a second way in, besides the Index. */
export default function Destinations() {
  return (
    <nav aria-label="Destinations" className="bg-ivory">
      <ul className="mx-auto grid max-w-frame grid-cols-2 gap-px bg-ink/15 md:grid-cols-6">
        {destinations.map((d) => (
          <li key={d.n}>
            <Link
              href={d.href}
              className={`group flex aspect-[4/5] flex-col justify-between p-4 transition-[filter] duration-500 hover:brightness-110 md:aspect-[3/5] md:p-5 ${dark.has(d.swatch) ? "text-[#efe6d2]" : "text-ink"}`}
              style={{ backgroundColor: d.swatch }}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-70">{d.n}</span>
              <span>
                <span className="block font-serif text-3xl uppercase leading-none transition-transform duration-500 group-hover:-translate-y-1 md:text-[clamp(1.15rem,2vw,2rem)]">
                  {d.name}
                </span>
                <span className="mt-2 block text-xs opacity-70">{d.note}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
