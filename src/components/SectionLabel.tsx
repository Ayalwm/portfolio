type Props = { index?: string; children: React.ReactNode; className?: string };

/** Small mono label at the top of a section. (`index` is accepted for compatibility but no longer shown.) */
export default function SectionLabel({ children, className = "" }: Props) {
  return (
    <p className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted ${className}`}>
      <span className="h-px w-8 bg-accent" aria-hidden />
      <span>{children}</span>
    </p>
  );
}
