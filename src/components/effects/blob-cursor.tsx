"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useSpring } from "motion/react";

export interface BlobCursorProps {
  color?: string;
  size?: number;
  label?: string;
  children?: ReactNode;
  className?: string;
}

export function BlobCursor({
  color = "#6366f1",
  size = 96,
  label = "Move cursor inside",
  children,
  className = "",
}: BlobCursorProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(false);

  const springX = useSpring(0, { stiffness: 220, damping: 24, mass: 0.6 });
  const springY = useSpring(0, { stiffness: 220, damping: 24, mass: 0.6 });
  const trailX = useSpring(0, { stiffness: 120, damping: 22, mass: 0.9 });
  const trailY = useSpring(0, { stiffness: 120, damping: 22, mass: 0.9 });

  return (
    <div
      ref={stageRef}
      onPointerMove={(e) => {
        if (reduceMotion) return;
        const rect = stageRef.current?.getBoundingClientRect();
        if (!rect) return;
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        springX.set(x);
        springY.set(y);
        trailX.set(x);
        trailY.set(y);
        setActive(true);
      }}
      onPointerLeave={() => setActive(false)}
      className={`relative grid min-h-56 w-full place-items-center overflow-hidden rounded-2xl border border-border bg-[#0b1020] p-6 text-white select-none ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      {!reduceMotion && (
        <>
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl transition-opacity duration-300"
            style={{
              x: trailX,
              y: trailY,
              width: size * 1.45,
              height: size * 1.45,
              background: color,
              opacity: active ? 0.48 : 0,
            }}
          />
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40 transition-opacity duration-200"
            style={{
              x: springX,
              y: springY,
              width: size * 0.55,
              height: size * 0.55,
              background: `radial-gradient(circle at 35% 35%, #ffffffaa, ${color})`,
              opacity: active ? 0.85 : 0,
            }}
          />
        </>
      )}
      <div className="relative z-10 text-center">
        {children ?? (
          <div className="space-y-1">
            <p className="text-sm font-semibold tracking-tight">{label}</p>
            <p className="text-xs text-white/65">
              Spring-coupled dual blob follower
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
