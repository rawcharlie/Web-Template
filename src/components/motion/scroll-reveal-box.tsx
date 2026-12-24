"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

export type RevealDirection = "up" | "down" | "left" | "right" | "scale";

export interface ScrollRevealBoxProps {
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  distance?: number;
  title?: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}

export function ScrollRevealBox({
  direction = "up",
  delay = 0,
  duration = 0.55,
  distance = 28,
  title = "Viewport Reveal",
  description = "Smooth entrance triggered once the element enters the viewport.",
  children,
  className = "",
}: ScrollRevealBoxProps) {
  const reduceMotion = useReducedMotion();

  const initial = reduceMotion
    ? { opacity: 1 }
    : direction === "scale"
      ? { opacity: 0, scale: 0.92 }
      : {
          opacity: 0,
          x: direction === "left" ? distance : direction === "right" ? -distance : 0,
          y: direction === "up" ? distance : direction === "down" ? -distance : 0,
        };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: reduceMotion ? 0 : duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`rounded-2xl border border-border bg-surface-elevated p-6 shadow-sm ${className}`}
    >
      {children ?? (
        <div className="space-y-1.5">
          <p className="text-base font-semibold text-foreground">{title}</p>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      )}
    </motion.div>
  );
}
