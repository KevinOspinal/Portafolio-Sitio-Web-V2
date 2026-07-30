"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

interface MotionProviderProps {
  children: ReactNode;
}

/**
 * reducedMotion="user" hace que TODAS las animaciones de Framer Motion
 * respeten prefers-reduced-motion automáticamente (ver DECISIONS.md,
 * ADR-0003). El reset de CSS en globals.css cubre animaciones/transiciones
 * CSS puras, pero no alcanza a Framer Motion porque anima vía JS, no vía
 * propiedades CSS de animation/transition.
 */
export function MotionProvider({ children }: MotionProviderProps) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
