"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

export interface TerrainMesh3dProps {
  color?: string;
  speed?: number;
  className?: string;
}

export function TerrainMesh3d({
  color = "#10b981",
  speed = 1,
  className = "",
}: TerrainMesh3dProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let time = 0;
    const cols = 20;
    const rows = 14;

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.clearRect(0, 0, w, h);
      if (!reduceMotion) time += 0.03 * speed;

      ctx.strokeStyle = color;
      ctx.lineWidth = 1.2;

      for (let r = 0; r < rows; r++) {
        const depth = r / (rows - 1);
        const persp = 0.45 + depth * 0.65;
        ctx.globalAlpha = 0.2 + depth * 0.75;
        ctx.beginPath();
        for (let c = 0; c < cols; c++) {
          const nx = c / (cols - 1) - 0.5;
          const elev =
            Math.sin(c * 0.45 + time) * Math.cos(r * 0.5 - time * 0.7) * 18;
          const sx = w / 2 + nx * w * 0.9 * persp;
          const sy = h * 0.28 + depth * h * 0.56 + elev * persp;
          if (c === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }
      if (!reduceMotion) raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [color, speed, reduceMotion]);

  return (
    <div
      className={`relative grid min-h-60 w-full place-items-end overflow-hidden rounded-2xl border border-border bg-[#07110f] p-4 text-white ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-label="3D procedural wave terrain mesh"
        className="absolute inset-0 h-full w-full"
      />
      <span className="relative z-10 rounded-full border border-white/20 bg-black/45 px-2.5 py-1 font-mono text-[10px]">
        3D Procedural Terrain Mesh
      </span>
    </div>
  );
}
