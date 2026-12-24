"use client";

import { useState } from "react";
import { useReducedMotion } from "motion/react";

export interface LensZoomProps {
  title?: string;
  zoom?: number;
  color?: string;
  className?: string;
}

export function LensZoom({
  title = "Precision Lens Inspect",
  zoom = 2.2,
  color = "#38bdf8",
  className = "",
}: LensZoomProps) {
  const reduceMotion = useReducedMotion();
  const [lens, setLens] = useState({ x: 50, y: 50, active: false });

  return (
    <div
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setLens({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
          active: true,
        });
      }}
      onPointerLeave={() => setLens((prev) => ({ ...prev, active: false }))}
      className={`relative h-60 w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border bg-[#0b1224] text-white select-none ${className}`}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(${color}44 1px, transparent 1px), linear-gradient(135deg, #172554, #090d16)`,
          backgroundSize: "18px 18px, 100% 100%",
        }}
      />
      <div className="relative z-10 flex h-full flex-col justify-between p-5">
        <span className="w-fit rounded-full border border-white/20 bg-black/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest">
          {zoom.toFixed(1)}× Loupe
        </span>
        <div>
          <p className="text-lg font-semibold tracking-tight">{title}</p>
          <p className="text-xs text-white/70">
            Hover across the canvas to magnify micro-detail
          </p>
        </div>
      </div>

      {lens.active && !reduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-20 size-28 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/80 shadow-xl"
          style={{
            left: `${lens.x}%`,
            top: `${lens.y}%`,
            backgroundImage: `radial-gradient(${color}aa 1.5px, transparent 1.5px), radial-gradient(circle at center, ${color}55, #0b1224)`,
            backgroundSize: `${Math.round(18 * zoom)}px ${Math.round(18 * zoom)}px, 100% 100%`,
            backgroundPosition: `${lens.x}% ${lens.y}%`,
          }}
        />
      )}
    </div>
  );
}
