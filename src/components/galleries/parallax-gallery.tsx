"use client";

import { useState } from "react";
import { useReducedMotion } from "motion/react";

export interface ParallaxGalleryProps {
  title?: string;
  speed?: number;
  className?: string;
}

const COLUMNS = [
  [
    { label: "Spatial Grid", tone: "#3b82f6" },
    { label: "Glass Echo", tone: "#8b5cf6" },
  ],
  [
    { label: "Kinetic Type", tone: "#ec4899" },
    { label: "Solar Drift", tone: "#f59e0b" },
  ],
  [
    { label: "Aurora Veil", tone: "#10b981" },
    { label: "Deep Horizon", tone: "#06b6d4" },
  ],
];

export function ParallaxGallery({
  title = "Parallax Columns",
  speed = 24,
  className = "",
}: ParallaxGalleryProps) {
  const reduceMotion = useReducedMotion();
  const [shift, setShift] = useState(0);

  return (
    <div
      onPointerMove={(e) => {
        if (reduceMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const norm = (e.clientY - rect.top) / rect.height - 0.5;
        setShift(norm * speed);
      }}
      onPointerLeave={() => setShift(0)}
      className={`w-full overflow-hidden rounded-2xl border border-border bg-surface p-5 ${className}`}
    >
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <span className="font-mono text-[11px] text-muted-foreground">
          Move vertically
        </span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {COLUMNS.map((col, colIdx) => {
          const direction = colIdx % 2 === 0 ? 1 : -1;
          return (
            <div
              key={colIdx}
              className="space-y-3 transition-transform duration-200 ease-out"
              style={{
                transform: reduceMotion
                  ? "none"
                  : `translateY(${(shift * direction).toFixed(1)}px)`,
              }}
            >
              {col.map((tile) => (
                <div
                  key={tile.label}
                  className="flex h-24 items-end rounded-xl border border-white/15 p-3 text-white shadow-sm"
                  style={{
                    background: `linear-gradient(155deg, ${tile.tone}cc, #0f172a)`,
                  }}
                >
                  <span className="text-xs font-semibold">{tile.label}</span>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
