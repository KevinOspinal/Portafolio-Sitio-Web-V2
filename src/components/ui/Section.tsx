import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

import { Container } from "./Container";

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  /**
   * Alterna el fondo entre secciones consecutivas. Es lo único que rompe la
   * monotonía de "todo blanco con un borde abajo" sin añadir un segundo color.
   */
  tone?: "base" | "surface";
  size?: "default" | "wide";
  /** Retícula técnica de fondo, para las secciones que deben pesar más. */
  grid?: boolean;
  /** Borde inferior. Se desactiva en la última sección, que ya limita con el footer. */
  divider?: boolean;
}

export function Section({
  id,
  children,
  className,
  tone = "base",
  size = "default",
  grid = false,
  divider = true,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "border-border relative py-24 sm:py-32",
        divider && "border-b",
        tone === "surface" ? "bg-surface" : "bg-background",
      )}
    >
      {grid ? (
        <div
          aria-hidden="true"
          className="bg-grid mask-fade-b pointer-events-none absolute inset-0"
        />
      ) : null}
      <Container size={size} className={cn("relative", className)}>
        {children}
      </Container>
    </section>
  );
}
