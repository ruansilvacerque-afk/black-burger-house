// components/ui/Reveal.tsx
"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type RevealDirection = "up" | "left" | "right";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: RevealDirection;
}

/**
 * Reveal — Black Burger House
 *
 * Wrapper reutilizável para animação de entrada (fade-in + deslocamento suave)
 * disparada quando o elemento entra na viewport. Usado para dar "vida" às
 * seções durante o scroll sem repetir configuração de animação em cada uma.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
}: RevealProps) {
  const offset = 24;

  const directionOffsets: Record<RevealDirection, { x: number; y: number }> = {
    up: { x: 0, y: offset },
    left: { x: -offset, y: 0 },
    right: { x: offset, y: 0 },
  };

  const { x, y } = directionOffsets[direction];

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  );
}