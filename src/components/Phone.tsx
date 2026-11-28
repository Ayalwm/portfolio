import Image from "next/image";

type Props = { src: string; alt: string; className?: string; priority?: boolean; sizes?: string };

/** A minimal device frame around a real app screenshot (720×1280). */
export default function Phone({ src, alt, className = "", priority, sizes = "(min-width: 768px) 18vw, 40vw" }: Props) {
  return (
    <div className={`rounded-[1.6rem] bg-ink p-[5px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] ${className}`}>
      <div className="relative aspect-[9/16] overflow-hidden rounded-[1.3rem] bg-white">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    </div>
  );
}
