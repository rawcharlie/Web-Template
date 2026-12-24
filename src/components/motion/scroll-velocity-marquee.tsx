"use client";

import { useState } from "react";
import { useReducedMotion } from "motion/react";

export interface ScrollVelocityMarqueeProps {
  items?: string[];
  speed?: number;
  reverse?: boolean;
  className?: string;
}

const DEFAULT_ITEMS = [
  "Design Tokens",
  "Motion Primitives",
  "Shader Surfaces",
  "Accessible UI",
  "Next.js Export",
  "Zero Lock-In",
];

export function ScrollVelocityMarquee({
  items = DEFAULT_ITEMS,
  speed = 18,
  reverse = false,
  className = "",
}: ScrollVelocityMarqueeProps) {
  const reduceMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);

  return (
    <div
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      className={`relative w-full overflow-hidden rounded-2xl border border-border bg-surface-elevated py-4 ${className}`}
      aria-label="Continuous velocity marquee"
    >
      <style>{`
        @keyframes wc-marquee-track {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
      <div
        className="flex w-max items-center gap-4"
        style={{
          animation: reduceMotion
            ? "none"
            : `wc-marquee-track ${Math.max(4, speed)}s linear infinite ${reverse ? "reverse" : "normal"}`,
          animationPlayState: paused ? "paused" : "running",
        }}
      >
        {[...items, ...items].map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-sm font-medium text-foreground"
          >
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
