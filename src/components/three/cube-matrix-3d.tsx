"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

export interface CubeMatrix3dProps {
  color?: string;
  speed?: number;
  className?: string;
}

const VERTICES: Array<[number, number, number]> = [
  [-1, -1, -1],
  [1, -1, -1],
  [1, 1, -1],
  [-1, 1, -1],
  [-1, -1, 1],
  [1, -1, 1],
  [1, 1, 1],
  [-1, 1, 1],
];

const EDGES: Array<[number, number]> = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
];

export function CubeMatrix3d({
  color = "#a855f7",
  speed = 1,
  className = "",
}: CubeMatrix3dProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let t = 0.6;
    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.clearRect(0, 0, w, h);
      if (!reduceMotion) t += 0.014 * speed;

      const scale = Math.min(w, h) * 0.24;
      const cx = w / 2;
      const cy = h / 2;

      const project = (v: [number, number, number], offsetScale: number) => {
        const [vx, vy, vz] = v;
        const x1 = vx * Math.cos(t) - vz * Math.sin(t);
        const z1 = vx * Math.sin(t) + vz * Math.cos(t);
        const y2 = vy * Math.cos(t * 0.7) - z1 * Math.sin(t * 0.7);
        const z2 = vy * Math.sin(t * 0.7) + z1 * Math.cos(t * 0.7);
        const p = 3.2 / (3.2 - z2);
        return [cx + x1 * scale * offsetScale * p, cy + y2 * scale * offsetScale * p] as const;
      };

      for (const layerScale of [1, 0.52]) {
        const projected = VERTICES.map((v) => project(v, layerScale));
        ctx.strokeStyle = layerScale === 1 ? color : "#ffffff";
        ctx.globalAlpha = layerScale === 1 ? 0.9 : 0.45;
        ctx.lineWidth = layerScale === 1 ? 2 : 1.2;
        for (const [a, b] of EDGES) {
          ctx.beginPath();
          ctx.moveTo(projected[a][0], projected[a][1]);
          ctx.lineTo(projected[b][0], projected[b][1]);
          ctx.stroke();
        }
      }
      if (!reduceMotion) raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [color, speed, reduceMotion]);

  return (
    <div
      className={`relative grid min-h-60 w-full place-items-end overflow-hidden rounded-2xl border border-border bg-[#0b0e1c] p-4 text-white ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-label="3D wireframe tesseract cube"
        className="absolute inset-0 h-full w-full"
      />
      <span className="relative z-10 rounded-full border border-white/20 bg-black/45 px-2.5 py-1 font-mono text-[10px]">
        3D Nested Wireframe
      </span>
    </div>
  );
}
