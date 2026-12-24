"use client";

import { useState } from "react";
import { useReducedMotion } from "motion/react";

export interface ScrollStackProps {
  className?: string;
}

const LAYERS = [
  { label: "Layer 01", title: "Discovery & Research", tone: "#3b82f6" },
  { label: "Layer 02", title: "Interactive Prototypes", tone: "#8b5cf6" },
  { label: "Layer 03", title: "Production Release", tone: "#10b981" },
];

export function ScrollStack({ className = "" }: ScrollStackProps) {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <div className={`w-full space-y-3 ${className}`}>
      <div className="relative h-48 w-full">
        {LAYERS.map((layer, idx) => {
          const offset = (idx - active + LAYERS.length) % LAYERS.length;
          return (
            <button
              key={layer.label}
              type="button"
              onClick={() => setActive((idx + 1) % LAYERS.length)}
              className="absolute inset-x-0 top-0 flex h-36 flex-col justify-between rounded-2xl border border-white/20 p-5 text-left text-white shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              style={{
                background: `linear-gradient(135deg, ${layer.tone}, #0f172a)`,
                zIndex: LAYERS.length - offset,
                transform: `translateY(${offset * 16}px) scale(${1 - offset * 0.05})`,
                opacity: 1 - offset * 0.18,
                transition: reduceMotion ? "none" : "all 0.38s cubic-bezier(0.22,1,0.36,1)",
              }}
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-white/75">
                {layer.label}
              </span>
              <span className="text-lg font-semibold">{layer.title}</span>
            </button>
          );
        })}
      </div>
      <p className="text-center text-xs text-muted-foreground">
        Click top card to cycle stacked depth layers
      </p>
    </div>
  );
}
