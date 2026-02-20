import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

const toneClasses = {
  brand: "border-brand-200 bg-brand-50 text-brand-900",
  neutral: "border-border bg-surface text-text-body",
  info: "border-info-border bg-info-bg text-info-text",
} as const;

type BadgeTone = keyof typeof toneClasses;

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
  tone?: BadgeTone;
};

export function Badge({ children, tone = "brand", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-[0.12em] uppercase",
        toneClasses[tone],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
