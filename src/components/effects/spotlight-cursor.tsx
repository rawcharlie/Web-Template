"use client";

import { useState, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";

export interface SpotlightCursorProps {
  color?: string;
  size?: number;
  label?: string;
  children?: ReactNode;
  className?: string;
}

export function SpotlightCursor({
  color = "#22d3ee",
  size = 240,
  label = "Hover to illuminate surface",
  children,
  className = "",
}: SpotlightCursorProps) {
  const reduceMotion = useReducedMotion();
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  return (
    <div
      onPointerMove={(e) => {
        if (reduceMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        setPos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        });
      }}
      onPointerLeave={() => setPos((prev) => ({ ...prev, active: false }))}
      className={`relative grid min-h-56 w-full place-items-center overflow-hidden rounded-2xl border border-border bg-[#070b14] p-6 text-white select-none ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0.35,
          background: pos.active
            ? `radial-gradient(${size}px circle at ${pos.x}px ${pos.y}px, ${color}38, transparent 72%)`
            : `radial-gradient(${size}px circle at 50% 50%, ${color}24, transparent 72%)`,
        }}
      />
      <div className="relative z-10 text-center">
        {children ?? (
          <div className="space-y-1">
            <p className="text-sm font-semibold tracking-tight">{label}</p>
            <p className="text-xs text-white/65">
              Radial pointer spotlight mask
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
