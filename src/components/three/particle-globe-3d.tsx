"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

export interface ParticleGlobe3dProps {
  color?: string;
  count?: number;
  speed?: number;
  className?: string;
}

export function ParticleGlobe3d({
  color = "#38bdf8",
  count = 160,
  speed = 1,
  className = "",
}: ParticleGlobe3dProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tiltRef = useRef({ x: 0.25, y: 0 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const total = Math.max(40, Math.min(320, Math.round(count)));
    const pts = Array.from({ length: total }, (_, i) => {
      const y = 1 - (i / (total - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = i * Math.PI * (3 - Math.sqrt(5));
      return { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r };
    });

    let raf = 0;
    let angle = 0;
    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.clearRect(0, 0, w, h);
      if (!reduceMotion) angle += 0.008 * speed;

      const rotY = angle + tiltRef.current.y;
      const rotX = tiltRef.current.x;
      const radius = Math.min(w, h) * 0.34;
      const cx = w / 2;
      const cy = h / 2;

      const projected = pts.map((p) => {
        const x1 = p.x * Math.cos(rotY) - p.z * Math.sin(rotY);
        const z1 = p.x * Math.sin(rotY) + p.z * Math.cos(rotY);
        const y2 = p.y * Math.cos(rotX) - z1 * Math.sin(rotX);
        const z2 = p.y * Math.sin(rotX) + z1 * Math.cos(rotX);
        const scale = 2.4 / (2.4 - z2);
        return {
          sx: cx + x1 * radius * scale,
          sy: cy + y2 * radius * scale,
          z: z2,
          size: Math.max(1.2, 2.2 * scale),
        };
      });
      projected.sort((a, b) => a.z - b.z);

      for (const p of projected) {
        ctx.globalAlpha = Math.max(0.18, Math.min(1, (p.z + 1.2) / 2.2));
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduceMotion) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [color, count, speed, reduceMotion]);

  return (
    <div
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        tiltRef.current = {
          y: ((e.clientX - rect.left) / rect.width - 0.5) * 2.2,
          x: ((e.clientY - rect.top) / rect.height - 0.5) * 1.4,
        };
      }}
      className={`relative grid min-h-60 w-full place-items-end overflow-hidden rounded-2xl border border-border bg-[#070b16] p-4 text-white ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D particle globe"
        className="absolute inset-0 h-full w-full"
      />
      <span className="relative z-10 rounded-full border border-white/20 bg-black/45 px-2.5 py-1 font-mono text-[10px]">
        3D Fibonacci Sphere · Move pointer to orbit
      </span>
    </div>
  );
}
