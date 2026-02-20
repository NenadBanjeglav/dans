import Image from "next/image";
import { cn } from "@/lib/cn";

type PhotoTileProps = {
  src: string;
  alt: string;
  sizes: string;
  caption?: string;
  badgeLabel?: string;
  className?: string;
  priority?: boolean;
};

export function PhotoTile({
  src,
  alt,
  sizes,
  caption,
  badgeLabel,
  className,
  priority = false,
}: PhotoTileProps) {
  return (
    <figure
      className={cn(
        "group relative overflow-hidden rounded-[1.2rem] border border-white/75 bg-brand-100 shadow-[0_28px_64px_-36px_rgba(15,23,42,0.42)]",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-900/8 to-transparent" />
      {badgeLabel ? (
        <span className="absolute top-3 left-3 rounded-full border border-white/45 bg-slate-950/42 px-3 py-1 text-[11px] font-semibold tracking-[0.08em] text-white uppercase backdrop-blur-sm">
          {badgeLabel}
        </span>
      ) : null}
      {caption ? (
        <figcaption className="absolute right-3 bottom-3 left-3 rounded-md border border-white/30 bg-slate-900/35 px-3 py-2 text-xs font-medium text-white backdrop-blur-sm">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
