import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { Badge } from "@/components/ui/badge";

type SectionHeaderProps = HTMLAttributes<HTMLDivElement> & {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  ...props
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "relative z-10",
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl",
        className,
      )}
      {...props}
    >
      {eyebrow ? <Badge>{eyebrow}</Badge> : null}
      <h2 className="mt-5 font-display text-4xl leading-tight text-text-strong md:text-5xl">{title}</h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-text-body md:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
