import {
  Boxes,
  ClipboardCheck,
  Cloud,
  Database,
  GitBranch,
  MonitorCheck,
  ShieldCheck,
  Users,
} from "lucide-react";

import type { SkillIcon } from "@/types";

const genericIcons = {
  ShieldCheck,
  ClipboardCheck,
  Users,
  GitBranch,
  Boxes,
  Cloud,
  Database,
  MonitorCheck,
} as const;

interface BrandIconProps {
  icon: SkillIcon;
  className?: string;
}

export function BrandIcon({ icon, className }: BrandIconProps) {
  if (icon.kind === "generic") {
    const Icon = genericIcons[icon.name];
    return <Icon className={className} aria-hidden="true" />;
  }

  return (
    // Monocromo con currentColor a propósito (no el hex de marca): garantiza
    // contraste AA consistente en modo claro/oscuro sin lógica condicional
    // por ícono (varios logos son casi negros, ej. GitHub, Next.js).
    <svg
      role="img"
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <title>{icon.title}</title>
      <path d={icon.path} />
    </svg>
  );
}
