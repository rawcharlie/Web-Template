"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export type PageTransitionPreset = "fade" | "slide-up" | "curtain" | "scale";

export interface PageTransitionProps {
  preset?: PageTransitionPreset;
  duration?: number;
  children?: ReactNode;
  className?: string;
}

const DEMO_VIEWS = [
  { id: "overview", title: "Overview Route", subtitle: "Clean entry choreography across views." },
  { id: "analytics", title: "Analytics Route", subtitle: "Preserves layout rhythm and focus state." },
  { id: "settings", title: "Settings Route", subtitle: "Honors prefers-reduced-motion automatically." },
];

export function PageTransition({
  preset = "slide-up",
  duration = 0.35,
  children,
  className = "",
}: PageTransitionProps) {
  const [viewIndex, setViewIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  const variants = {
    fade: { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } },
    "slide-up": {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -12 },
    },
    curtain: {
      initial: { opacity: 0, clipPath: "inset(0 0 100% 0)" },
      animate: { opacity: 1, clipPath: "inset(0 0 0% 0)" },
      exit: { opacity: 0, clipPath: "inset(100% 0 0 0)" },
    },
    scale: {
      initial: { opacity: 0, scale: 0.95 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 1.03 },
    },
  }[preset];

  if (children) {
    return (
      <motion.div
        initial={reduceMotion ? false : variants.initial}
        animate={variants.animate}
        exit={reduceMotion ? undefined : variants.exit}
        transition={{ duration: reduceMotion ? 0 : duration, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  const active = DEMO_VIEWS[viewIndex];

  return (
    <div className={`w-full space-y-3 rounded-2xl border border-border bg-surface-elevated p-5 ${className}`}>
      <div className="flex flex-wrap items-center gap-1.5">
        {DEMO_VIEWS.map((view, idx) => (
          <button
            key={view.id}
            type="button"
            onClick={() => setViewIndex(idx)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              idx === viewIndex
                ? "bg-primary text-primary-foreground"
                : "bg-surface text-muted-foreground hover:text-foreground"
              }`}
          >
            {view.title.split(" ")[0]}
          </button>
        ))}
      </div>
      <div className="min-h-28 overflow-hidden rounded-xl border border-border bg-surface p-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={reduceMotion ? false : variants.initial}
            animate={variants.animate}
            exit={reduceMotion ? undefined : variants.exit}
            transition={{ duration: reduceMotion ? 0 : duration, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-base font-semibold text-foreground">{active.title}</p>
            <p className="mt-1 text-xs text-muted-foreground">{active.subtitle}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
