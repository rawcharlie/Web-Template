"use client";
import { useEffect, useRef } from "react";

export type BackgroundProps = {
  color?: string;
  accent?: string;
  base?: string;
  speed?: number;
  intensity?: number;
  pointer?: "on" | "off";
  height?: number;
  fill?: boolean;
  className?: string;
};
export type Paint = (scene: {
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
  t: number;
  x: number;
  y: number;
  a: string;
  b: string;
  random: () => number;
  glow: (x: number, y: number, r: number, color: string, alpha: number) => void;
}) => void;

export function BackgroundStage({
  paint,
  color = "#32f2ce",
  accent = "#9055ff",
  base = "#060d20",
  speed = 1,
  intensity = 85,
  pointer = "on",
  height,
  fill = false,
  className,
}: BackgroundProps & { paint: Paint }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx || !canvas) return;
    const target = fill ? canvas.parentElement : canvas;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      visible = false,
      previous = 0,
      time = 0,
      x = 0.5,
      y = 0.5,
      tx = 0.5,
      ty = 0.5;
    const valid = (s: string) => (/^#[a-f\d]{6}$/i.test(s) ? s : "#6688ff");
    const a = valid(color),
      b = valid(accent);
    function draw() {
      if (!ctx || !canvas || !canvas.width || !canvas.height) return;
      const w = 1000,
        h = (1000 * canvas.height) / canvas.width;
      ctx.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, intensity / 100));
      let seed = 773;
      const random = () =>
        (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
      function glow(
        cx: number,
        cy: number,
        r: number,
        c: string,
        alpha: number,
      ) {
        if (!ctx) return;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        g.addColorStop(0, c);
        g.addColorStop(1, c + "00");
        ctx.save();
        ctx.globalAlpha *= alpha;
        ctx.fillStyle = g;
        ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
        ctx.restore();
      }
      paint({ ctx, w, h, t: time, x: x * w, y: y * h, a, b, random, glow });
      ctx.restore();
    }
    function tick(now: number) {
      if (now - previous >= 32) {
        time += previous ? Math.min(80, now - previous) * 0.001 * speed : 0;
        previous = now;
        x += (tx - x) * 0.1;
        y += (ty - y) * 0.1;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    function resume() {
      cancelAnimationFrame(frame);
      previous = 0;
      if (!visible || document.hidden) return;
      draw();
      if (!reduce.matches && speed > 0) frame = requestAnimationFrame(tick);
    }
    const size = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (!width || !height) return;
      const scale = Math.min(
        devicePixelRatio || 1,
        1.6,
        1440 / width,
        1080 / height,
      );
      canvas.width = Math.max(1, Math.round(width * scale));
      canvas.height = Math.max(1, Math.round(height * scale));
      resume();
    });
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      resume();
    });
    function move(e: PointerEvent) {
      if (!canvas || reduce.matches) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width && rect.height) {
        tx = (e.clientX - rect.left) / rect.width;
        ty = (e.clientY - rect.top) / rect.height;
      }
    }
    function leave() {
      tx = ty = 0.5;
    }
    if (pointer === "on") {
      target?.addEventListener("pointermove", move);
      target?.addEventListener("pointerleave", leave);
    }
    size.observe(canvas);
    view.observe(canvas);
    reduce.addEventListener("change", resume);
    document.addEventListener("visibilitychange", resume);
    return () => {
      size.disconnect();
      view.disconnect();
      cancelAnimationFrame(frame);
      target?.removeEventListener("pointermove", move);
      target?.removeEventListener("pointerleave", leave);
      reduce.removeEventListener("change", resume);
      document.removeEventListener("visibilitychange", resume);
    };
  }, [paint, color, accent, speed, pointer, fill, intensity]);
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={className}
      style={{
        display: "block",
        width: "100%",
        height: fill ? "100%" : (height ?? "clamp(240px,44vh,520px)"),
        backgroundColor: base,
        ...(fill
          ? {
              position: "absolute",
              inset: 0,
              zIndex: -1,
              pointerEvents: "none",
            }
          : {}),
      }}
    />
  );
}
const paint: Paint = ({ ctx, w, h, t, x, y, a, b, glow }) => {
  glow(x, y, h * 0.9, b, 0.4);
  for (let j = 0; j < 3; j++) {
    const c = j % 2 ? a : b;
    for (let i = 0; i < w; i += 3) {
      const u = i / w;
      const edge =
        h *
          (0.46 +
            0.15 * Math.sin(5 * u + t * 0.56 + j) +
            0.09 * Math.sin(11 * u - t * 0.43 + j * 0.6) +
            0.06 * j) +
        0.16 * (y - h * 0.5);
      const height = h * (0.52 + 0.18 * Math.cos(8 * u + t + j));
      const g = ctx.createLinearGradient(i, edge - height, i, edge + h * 0.21);
      g.addColorStop(0, c + "00");
      g.addColorStop(0.64, c + "50");
      g.addColorStop(0.76, c + "b0");
      g.addColorStop(1, c + "00");
      ctx.fillStyle = g;
      ctx.fillRect(i, edge - height, 3, height + h * 0.21);
    }
  }
};
export function AuroraBackground(props: BackgroundProps) {
  return (
    <BackgroundStage
      paint={paint}
      color="#32f2ce"
      accent="#9055ff"
      base="#060d20"
      {...props}
    />
  );
}
