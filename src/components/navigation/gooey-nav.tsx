"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export interface GooeyNavItem {
  label: string;
  href?: string;
}

export interface GooeyNavProps {
  items?: GooeyNavItem[];
  className?: string;
}

const DEFAULT_ITEMS: GooeyNavItem[] = [
  { label: "Overview", href: "#overview" },
  { label: "Components", href: "#components" },
  { label: "Playground", href: "#playground" },
  { label: "Templates", href: "#templates" },
];

export function GooeyNav({
  items = DEFAULT_ITEMS,
  className = "",
}: GooeyNavProps) {
  const [active, setActive] = useState(0);
  const id = useId();
  const reduceMotion = useReducedMotion();

  return (
    <nav
      aria-label="Spring pill navigation"
      className={`inline-flex flex-wrap items-center gap-1 rounded-full border border-border bg-surface-elevated p-1.5 shadow-sm ${className}`}
    >
      {items.map((item, idx) => {
        const isCurrent = idx === active;
        return (
          <a
            key={item.label}
            href={item.href ?? "#"}
            onClick={(e) => {
              e.preventDefault();
              setActive(idx);
            }}
            aria-current={isCurrent ? "page" : undefined}
            className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              isCurrent
                ? "text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {isCurrent && (
              <motion.span
                layoutId={`gooey-pill-${id}`}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 380, damping: 30 }
                }
                className="absolute inset-0 rounded-full bg-primary shadow-sm"
              />
            )}
            <span className="relative z-10">{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
