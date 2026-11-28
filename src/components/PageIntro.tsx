import SectionLabel from "./SectionLabel";

type Props = {
  index: string;
  label: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  children?: React.ReactNode;
};

/** Opening block for inner pages: label, one h1, optional lede. */
export default function PageIntro({ index, label, title, lede, children }: Props) {
  return (
    <header className="mx-auto max-w-frame px-5 pb-14 pt-32 md:px-10 md:pb-20 md:pt-44">
      <SectionLabel index={index} className="fade-in">
        {label}
      </SectionLabel>
      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-6">
        <h1 className="line-mask font-serif text-[clamp(3rem,8.5vw,8rem)] leading-[0.9] tracking-[-0.025em] md:col-span-8">
          <span>{title}</span>
        </h1>
        {lede && (
          <div className="fade-in self-end text-lg leading-snug text-muted md:col-span-4" style={{ ["--delay" as string]: "350ms" }}>
            {lede}
          </div>
        )}
      </div>
      {children}
    </header>
  );
}
