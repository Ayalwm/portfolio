/** Illustrative tailoring artifacts (decoration, not product UI). */

// Sample values shown in the app's own sample data screen.
const sample = [
  ["Shoulder", "40"],
  ["Bust", "90"],
  ["Upper length", "118"],
  ["Skirt length", "102"],
  ["Sleeve", "57"],
  ["Waist", "72"],
];

export function MeasurementSheet({ className = "" }: { className?: string }) {
  return (
    <div className={`bg-[#f6f0e2] p-5 text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] ${className}`}>
      <div className="flex items-baseline justify-between border-b border-ink/30 pb-2 font-mono text-[9px] uppercase tracking-[0.18em]">
        <span>Kemis · ልኬት</span>
        <span>cm</span>
      </div>
      <dl className="mt-2">
        {sample.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between border-b border-dashed border-ink/20 py-1.5 text-sm">
            <dt className="font-serif text-base">{k}</dt>
            <dd className="font-mono text-xs">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 font-mono text-[8px] uppercase tracking-[0.18em] text-ink/50">Illustration · app sample values</p>
    </div>
  );
}

export function Garment({ className = "" }: { className?: string }) {
  // A simple dress pattern drawn like a paper cutting template.
  return (
    <svg viewBox="0 0 200 260" className={className} aria-hidden>
      <g fill="none" stroke="#efe6d2" strokeWidth="1.2">
        <path d="M70 20 Q100 38 130 20 L150 40 L138 70 Q132 90 136 110 L170 245 L30 245 L64 110 Q68 90 62 70 L50 40 Z" strokeDasharray="5 4" />
        <path d="M70 20 Q100 38 130 20" />
        <path d="M64 110 Q100 120 136 110" strokeOpacity="0.5" />
        <path d="M100 38 L100 245" strokeOpacity="0.25" />
      </g>
      <g fill="#e0a54a" fontFamily="monospace" fontSize="7" letterSpacing="1">
        <text x="152" y="38">A</text>
        <text x="140" y="112">B</text>
        <text x="172" y="248">C</text>
      </g>
    </svg>
  );
}

export function TapeMeasure({ className = "" }: { className?: string }) {
  return (
    <div className={`h-6 bg-[#e0a54a] ${className}`} aria-hidden>
      <div
        className="h-full w-full"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(23,22,20,0.65) 0 1px, transparent 1px 8px), repeating-linear-gradient(90deg, rgba(23,22,20,0.85) 0 1px, transparent 1px 40px)",
          backgroundSize: "100% 40%, 100% 75%",
          backgroundRepeat: "no-repeat",
        }}
      />
    </div>
  );
}
