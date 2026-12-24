"use client";

import { useState, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";

export interface CrosshairCursorProps {
  color?: string;
  label?: string;
  children?: ReactNode;
  className?: string;
}

export function CrosshairCursor({
  color = "#10b981",
  label = "Inspect coordinates",
  children,
  className = "",
}: CrosshairCursorProps) {
  const reduceMotion = useReducedMotion();
  const [coords, setCoords] = useState({ x: 160, y: 110, active: false });

  return (
    <div
      onPointerMove={(e) => {
        if (reduceMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        setCoords({
          x: Math.round(e.clientX - rect.left),
          y: Math.round(e.clientY - rect.top),
          active: true,
        });
      }}
      onPointerLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      className={`relative grid min-h-56 w-full cursor-crosshair place-items-center overflow-hidden rounded-2xl border border-border bg-[#090d16] p-6 text-white select-none ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 h-px transition-opacity duration-150"
        style={{
          top: coords.y,
          background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
          opacity: coords.active ? 0.75 : 0.2,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-px transition-opacity duration-150"
        style={{
          left: coords.x,
          background: `linear-gradient(180deg, transparent, ${color}, transparent)`,
          opacity: coords.active ? 0.75 : 0.2,
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute rounded border px-1.5 py-0.5 font-mono text-[10px]"
        style={{
          left: Math.min(coords.x + 10, 240),
          top: Math.max(coords.y - 24, 8),
          borderColor: `${color}66`,
          backgroundColor: "rgba(9,13,22,0.85)",
          color,
        }}
      >
        {coords.x}, {coords.y}
      </span>
      <div className="relative z-10 text-center">
        {children ?? (
          <div className="space-y-1">
            <p className="text-sm font-semibold tracking-tight">{label}</p>
            <p className="text-xs text-white/65">
              Precision axis reticle &amp; coordinate HUD
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
