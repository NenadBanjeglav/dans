import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SplitLayoutProps = {
  lead: ReactNode;
  aside: ReactNode;
  reverseDesktop?: boolean;
  className?: string;
  leadClassName?: string;
  asideClassName?: string;
};

export function SplitLayout({
  lead,
  aside,
  reverseDesktop = false,
  className,
  leadClassName,
  asideClassName,
}: SplitLayoutProps) {
  return (
    <div className={cn("split-layout", reverseDesktop && "split-layout--reverse", className)}>
      <div className={cn("min-w-0", leadClassName)}>{lead}</div>
      <div className={cn("min-w-0", asideClassName)}>{aside}</div>
    </div>
  );
}
