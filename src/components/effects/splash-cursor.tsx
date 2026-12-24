"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";

export interface SplashCursorProps {
  color?: string;
  accent?: string;
  intensity?: number;
  label?: string;
  children?: ReactNode;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
  tone: string;
}

export function SplashCursor({
  color = "#38bdf8",
  accent = "#f472b6",
  intensity = 70,
  label = "Sweep or click to splash",
  children,
  className = "",
}: SplashCursorProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage || reduceMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const syncSize = () => {
      const rect = stage.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width));
      canvas.height = Math.max(1, Math.floor(rect.height));
    };
    syncSize();
    const observer = new ResizeObserver(syncSize);
    observer.observe(stage);

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy = p.vy * 0.96 + 0.04;
        p.life -= 1;
        if (p.life <= 0) {
          list.splice(i, 1);
          continue;
        }
        const alpha = p.life / p.maxLife;
        ctx.save();
        ctx.globalAlpha = alpha * 0.85;
        ctx.fillStyle = p.tone;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * (0.4 + 0.6 * alpha), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [reduceMotion]);

  function emit(x: number, y: number, count: number) {
    if (reduceMotion) return;
    const scale = Math.max(0.25, Math.min(2, intensity / 65));
    const palette = [color, accent, "#ffffff"];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (1 + Math.random() * 3.2) * scale;
      const maxLife = 24 + Math.floor(Math.random() * 24);
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 2 + Math.random() * 4.5,
        life: maxLife,
        maxLife,
        tone: palette[i % palette.length],
      });
    }
    if (particlesRef.current.length > 260) {
      particlesRef.current.splice(0, particlesRef.current.length - 260);
    }
  }

  return (
    <div
      ref={stageRef}
      onPointerMove={(e) => {
        const rect = stageRef.current?.getBoundingClientRect();
        if (!rect) return;
        emit(e.clientX - rect.left, e.clientY - rect.top, 3);
      }}
      onClick={(e) => {
        const rect = stageRef.current?.getBoundingClientRect();
        if (!rect) return;
        emit(e.clientX - rect.left, e.clientY - rect.top, 16);
      }}
      className={`relative grid min-h-56 w-full place-items-center overflow-hidden rounded-2xl border border-border bg-[#090d1a] p-6 text-white select-none ${className}`}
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
              Interactive fluid particle splash trail
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
