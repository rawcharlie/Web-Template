"use client";

import { useState } from "react";

export interface StickyStep {
  title: string;
  description: string;
  accent: string;
}

export interface StickyScrollRevealProps {
  steps?: StickyStep[];
  className?: string;
}

const DEFAULT_STEPS: StickyStep[] = [
  {
    title: "01 · Compose Visually",
    description: "Drop sections, interactive cards, and motion blocks onto the live canvas.",
    accent: "#3b82f6",
  },
  {
    title: "02 · Synchronize Tokens",
    description: "Update brand colors, typography scale, and corner radii globally in real time.",
    accent: "#8b5cf6",
  },
  {
    title: "03 · Ship Clean TSX",
    description: "Export portable Next.js + Tailwind v4 projects with zero proprietary runtime.",
    accent: "#10b981",
  },
];

export function StickyScrollReveal({
  steps = DEFAULT_STEPS,
  className = "",
}: StickyScrollRevealProps) {
  const [active, setActive] = useState(0);
  const current = steps[active] ?? steps[0];

  return (
    <div
      className={`grid w-full gap-4 rounded-2xl border border-border bg-surface-elevated p-5 md:grid-cols-2 ${className}`}
    >
      <div className="space-y-2.5">
        {steps.map((step, idx) => {
          const isCurrent = idx === active;
          return (
            <button
              key={step.title}
              type="button"
              onClick={() => setActive(idx)}
              onMouseEnter={() => setActive(idx)}
              aria-current={isCurrent ? "step" : undefined}
              className={`w-full rounded-xl border p-3.5 text-left transition-all ${
                isCurrent
                  ? "border-primary bg-primary-muted/60 shadow-sm"
                  : "border-border bg-surface opacity-75 hover:opacity-100"
              }`}
            >
              <p className="text-sm font-semibold text-foreground">{step.title}</p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                {step.description}
              </p>
            </button>
          );
        })}
      </div>

      <div
        className="flex min-h-52 flex-col justify-between rounded-xl border border-white/15 p-5 text-white transition-colors duration-300"
        style={{
          background: `radial-gradient(circle at 30% 25%, ${current.accent}aa, #0f172a 75%)`,
        }}
      >
        <span className="w-fit rounded-full border border-white/20 bg-black/30 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider">
          Active Stage
        </span>
        <div>
          <p className="text-lg font-semibold">{current.title}</p>
          <p className="mt-1 text-xs text-white/80">{current.description}</p>
        </div>
      </div>
    </div>
  );
}
