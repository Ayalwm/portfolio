import { ArrowUp } from "lucide-react";
import { site } from "@/content/site";
import LocalTime from "./LocalTime";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-frame flex-col gap-6 px-5 py-8 font-mono text-[11px] uppercase tracking-[0.16em] text-muted md:flex-row md:items-center md:justify-between md:px-10">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p>
          Designed &amp; built in Bahir Dar · <LocalTime /> EAT
        </p>
        <a href="#top" className="inline-flex items-center gap-2 text-ink hover:text-accent">
          Back to top <ArrowUp size={13} strokeWidth={1.5} />
        </a>
      </div>
    </footer>
  );
}
