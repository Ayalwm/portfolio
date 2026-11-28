import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";

export const metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80svh] max-w-frame flex-col justify-center px-5 pt-24 md:px-10">
      <SectionLabel index="404">Not found</SectionLabel>
      <h1 className="mt-8 font-serif text-[clamp(3rem,9vw,8rem)] leading-[0.9] tracking-[-0.02em]">
        This page <em className="text-accent">doesn&apos;t exist</em>.
      </h1>
      <div className="mt-10 flex flex-wrap gap-8 text-sm">
        {[
          { href: "/", label: "Home" },
          { href: "/work", label: "Selected work" },
          { href: "/contact", label: "Contact" },
        ].map((l) => (
          <Link key={l.href} href={l.href} className="link-draw inline-flex items-center gap-1.5 pb-0.5">
            {l.label} <ArrowUpRight size={14} strokeWidth={1.5} />
          </Link>
        ))}
      </div>
    </section>
  );
}
