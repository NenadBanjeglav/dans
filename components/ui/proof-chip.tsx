import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type ProofChipProps = HTMLAttributes<HTMLLIElement> & {
  children: ReactNode;
};

export function ProofChip({ children, className, ...props }: ProofChipProps) {
  return (
    <li
      className={cn(
        "inline-flex items-center gap-2 rounded-xl border border-info-border bg-info-bg px-4 py-3 text-sm font-medium text-info-text",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        className="h-2 w-2 rounded-full bg-brand-700 shadow-[0_0_0_3px_rgba(174,214,241,0.8)]"
      />
      <span>{children}</span>
    </li>
  );
}
