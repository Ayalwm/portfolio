import { site } from "@/content/site";
import SectionLabel from "../SectionLabel";

const facts = [
  { label: "Now", value: "Co-founder, Finot Technologies" },
  { label: "Building", value: "Tailors · Finot Verify" },
  { label: "Studied", value: "B.Sc. Software Engineering, Bahir Dar University" },
  { label: "Based in", value: `${site.city}, ${site.country}` },
];

export default function HomeIntro() {
  return (
    <section aria-labelledby="intro-title" className="mx-auto max-w-frame px-5 py-24 md:px-10 md:py-32">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-6">
        <div className="reveal md:col-span-7">
          <SectionLabel index="01">Introduction</SectionLabel>
          <h2 id="intro-title" className="mt-8 font-serif text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.05] tracking-[-0.01em]">
            I&apos;m Ayal, a full-stack and Flutter developer in Bahir Dar. I build software that has to work in a
            real shop, a real cafeteria, a real team, <em className="text-accent">and keep working</em>.
          </h2>
        </div>
        <dl className="reveal self-end md:col-span-4 md:col-start-9" style={{ ["--delay" as string]: "120ms" }}>
          {facts.map((f) => (
            <div key={f.label} className="grid grid-cols-[6rem_1fr] gap-4 border-t border-line py-3 text-[15px] last:border-b">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
