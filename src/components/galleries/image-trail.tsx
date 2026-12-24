"use client";

import { useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

export interface ImageTrailProps {
  color?: string;
  label?: string;
  className?: string;
}

interface Stamp {
  id: number;
  x: number;
  y: number;
  rotate: number;
  tone: string;
}

const TONES = ["#6366f1", "#ec4899", "#0ea5e9", "#10b981", "#f59e0b"];

export function ImageTrail({
  color = "#6366f1",
  label = "Sweep pointer to spawn frame trail",
  className = "",
}: ImageTrailProps) {
  const reduceMotion = useReducedMotion();
  const [stamps, setStamps] = useState<Stamp[]>([]);
  const lastPos = useRef({ x: 0, y: 0, id: 0 });

  return (
    <div
      onPointerMove={(e) => {
        if (reduceMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const dist = Math.hypot(x - lastPos.current.x, y - lastPos.current.y);
        if (dist < 42) return;
        const id = ++lastPos.current.id;
        lastPos.current.x = x;
        lastPos.current.y = y;
        const tone = id % 2 === 0 ? color : TONES[id % TONES.length];
        const rotate = ((id % 5) - 2) * 7;
        setStamps((prev) => [...prev.slice(-6), { id, x, y, rotate, tone }]);
      }}
      onPointerLeave={() => setStamps([])}
      className={`relative grid min-h-64 w-full place-items-center overflow-hidden rounded-2xl border border-border bg-[#0b0f1c] p-6 text-white select-none ${className}`}
    >
      {stamps.map((stamp, idx) => {
        const fade = (idx + 1) / stamps.length;
        return (
          <div
            key={stamp.id}
            aria-hidden="true"
            className="pointer-events-none absolute h-24 w-20 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl border border-white/25 shadow-lg transition-opacity duration-300"
            style={{
              left: stamp.x,
              top: stamp.y,
              opacity: fade,
              transform: `rotate(${stamp.rotate}deg) scale(${0.82 + fade * 0.2})`,
              background: `linear-gradient(145deg, ${stamp.tone}, #111827)`,
            }}
          >
            <div className="flex h-full flex-col justify-between p-2">
              <span className="h-2 w-6 rounded-full bg-white/40" />
              <span className="font-mono text-[10px] text-white/80">
                #{String(stamp.id).padStart(2, "0")}
              </span>
            </div>
          </div>
        );
      })}
      <div className="relative z-10 rounded-full border border-white/15 bg-black/45 px-4 py-2 text-center backdrop-blur-xs">
        <p className="text-xs font-medium text-white/90">{label}</p>
      </div>
    </div>
  );
}
