import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

interface IconLinkProps {
  href: string;
  label: string;
  children: ReactNode;
  className?: string;
}

export function IconLink({ href, label, children, className }: IconLinkProps) {
  const isExternal = /^https?:\/\//.test(href);

  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      className={cn(
        "border-border text-muted-foreground hover:border-accent hover:text-accent hover:bg-accent-soft inline-flex size-10 items-center justify-center rounded-full border transition-all duration-200 hover:-translate-y-0.5",
        className,
      )}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
