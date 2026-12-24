"use client";

import { useState } from "react";
import { useReducedMotion } from "motion/react";

export interface PixelTransitionProps {
  primaryLabel?: string;
  secondaryLabel?: string;
  color?: string;
  className?: string;
}

export function PixelTransition({
  primaryLabel = "Original View",
  secondaryLabel = "Revealed State",
  color = "#a855f7",
  className = "",
}: PixelTransitionProps) {
  const [revealed, setRevealed] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <button
      type="button"
      aria-pressed={revealed}
      onClick={() => setRevealed((prev) => !prev)}
      className={`group relative flex h-56 w-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-[#0d111e] p-5 text-left text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 grid grid-cols-8 grid-rows-6"
      >
        {Array.from({ length: 48 }, (_, i) => {
          const delay = reduceMotion ? 0 : ((i * 19) % 24) * 14;
          return (
            <span
              key={i}
              style={{
                backgroundColor: revealed ? color : "#1e293b",
                opacity: revealed ? 0.9 : 0.35,
                transform: revealed ? "scale(1)" : "scale(0.86)",
                transition: reduceMotion
                  ? "none"
                  : `all 0.35s ease ${delay}ms`,
              }}
            />
          );
        })}
      </div>

      <span className="relative z-10 w-fit rounded-full border border-white/25 bg-black/45 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider">
        Click to dissolve
      </span>
      <span className="relative z-10 block">
        <span className="block text-xl font-semibold tracking-tight">
          {revealed ? secondaryLabel : primaryLabel}
        </span>
        <span className="mt-1 block text-xs text-white/75">
          48-tile staggered pixel transition
        </span>
      </span>
    </button>
  );
}
