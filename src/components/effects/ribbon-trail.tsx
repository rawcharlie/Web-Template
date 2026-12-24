"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";

export interface RibbonTrailProps {
  color?: string;
  width?: number;
  label?: string;
  children?: ReactNode;
  className?: string;
}

interface Point {
  x: number;
  y: number;
  age: number;
}

export function RibbonTrail({
  color = "#a855f7",
  width = 14,
  label = "Draw with your pointer",
  children,
  className = "",
}: RibbonTrailProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointsRef = useRef<Point[]>([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage || reduceMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const syncSize = () => {
      const rect = stage.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width));
      canvas.height = Math.max(1, Math.floor(rect.height));
    };
    syncSize();
    const observer = new ResizeObserver(syncSize);
    observer.observe(stage);

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const pts = pointsRef.current;
      for (let i = pts.length - 1; i >= 0; i--) {
        pts[i].age += 1;
        if (pts[i].age > 28) pts.splice(i, 1);
      }
      if (pts.length > 1) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let i = 1; i < pts.length; i++) {
          const prev = pts[i - 1];
          const curr = pts[i];
          const ratio = 1 - curr.age / 28;
          ctx.strokeStyle = color;
          ctx.globalAlpha = Math.max(0, ratio * 0.85);
          ctx.lineWidth = Math.max(1.5, width * ratio);
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [color, width, reduceMotion]);

  return (
    <div
      ref={stageRef}
      onPointerMove={(e) => {
        if (reduceMotion) return;
        const rect = stageRef.current?.getBoundingClientRect();
        if (!rect) return;
        pointsRef.current.push({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          age: 0,
        });
        if (pointsRef.current.length > 64) {
          pointsRef.current.shift();
        }
      }}
      className={`relative grid min-h-56 w-full place-items-center overflow-hidden rounded-2xl border border-border bg-[#0c0e1d] p-6 text-white select-none ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      <div className="relative z-10 text-center">
        {children ?? (
          <div className="space-y-1">
            <p className="text-sm font-semibold tracking-tight">{label}</p>
            <p className="text-xs text-white/65">
              Tapering vector ribbon trail
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
