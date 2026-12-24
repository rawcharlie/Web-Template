"use client";

import { useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

export interface MagnetLinesProps {
  color?: string;
  rows?: number;
  columns?: number;
  className?: string;
}

export function MagnetLines({
  color = "#60a5fa",
  rows = 5,
  columns = 9,
  className = "",
}: MagnetLinesProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);

  const safeRows = Math.max(3, Math.min(8, Math.round(rows)));
  const safeCols = Math.max(4, Math.min(12, Math.round(columns)));
  const total = safeRows * safeCols;

  return (
    <div
      ref={gridRef}
      onPointerMove={(e) => {
        if (reduceMotion) return;
        const rect = gridRef.current?.getBoundingClientRect();
        if (!rect) return;
        setPointer({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }}
      onPointerLeave={() => setPointer(null)}
      className={`grid min-h-56 w-full place-items-center overflow-hidden rounded-2xl border border-border bg-[#0b1120] p-6 select-none ${className}`}
      style={{
        gridTemplateColumns: `repeat(${safeCols}, minmax(0, 1fr))`,
      }}
      aria-label="Magnetic cursor needle field"
    >
      {Array.from({ length: total }, (_, idx) => {
        const row = Math.floor(idx / safeCols);
        const col = idx % safeCols;
        const nx = (col + 0.5) / safeCols;
        const ny = (row + 0.5) / safeRows;
        const angle = pointer
          ? (Math.atan2(pointer.y - ny, pointer.x - nx) * 180) / Math.PI
          : -35;
        return (
          <span
            key={idx}
            aria-hidden="true"
            className="block h-0.5 w-4 rounded-full transition-transform duration-100 ease-out"
            style={{
              backgroundColor: color,
              opacity: pointer ? 0.9 : 0.45,
              transform: `rotate(${angle.toFixed(1)}deg)`,
            }}
          />
        );
      })}
    </div>
  );
}
