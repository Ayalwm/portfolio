type Props = { index: string; children: React.ReactNode; className?: string };

/** Small mono label used at the top of each section: "(02) About". */
export default function SectionLabel({ index, children, className = "" }: Props) {
  return (
    <p className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted ${className}`}>
      <span className="text-accent">({index})</span>
      <span className="h-px w-8 bg-line" aria-hidden />
      <span>{children}</span>
    </p>
  );
}
