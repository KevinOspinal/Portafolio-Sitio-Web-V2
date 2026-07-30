import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

interface BadgeProps {
  children: ReactNode;
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        // Monoespaciada y esquinas rectas: los badges siempre son stack técnico,
        // y en mono se leen como código en vez de como etiquetas de marketing.
        "border-border bg-muted text-muted-foreground inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-xs",
        className,
      )}
    >
      {children}
    </span>
  );
}
