"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type RevealDirection = "up" | "down" | "left" | "right" | "none";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Distancia inicial en px que recorre al aparecer. */
  y?: number;
  /** Eje y sentido del desplazamiento inicial. */
  direction?: RevealDirection;
  /** Añade un desenfoque de entrada. Reservado para piezas grandes (hero, portadas). */
  blur?: boolean;
  /** Escala inicial. Útil en tarjetas para que "crezcan" en vez de solo deslizarse. */
  scale?: number;
}

/**
 * Curva expo-out: arranca rápido y frena largo. Es lo que separa una entrada
 * que se siente diseñada de la típica de `ease-out` en 0.5s.
 */
const EASE = [0.16, 1, 0.3, 1] as const;

function offsetFor(direction: RevealDirection, distance: number) {
  switch (direction) {
    case "up":
      return { y: distance };
    case "down":
      return { y: -distance };
    case "left":
      return { x: distance };
    case "right":
      return { x: -distance };
    case "none":
      return {};
  }
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 16,
  direction = "up",
  blur = false,
  scale = 1,
}: RevealProps) {
  const offset = offsetFor(direction, y);

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        scale,
        ...offset,
        ...(blur ? { filter: "blur(8px)" } : {}),
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        ...(blur ? { filter: "blur(0px)" } : {}),
      }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
