"use client";
import {
  BackgroundStage,
  type BackgroundProps,
  type Paint,
} from "@/components/backgrounds/aurora-background";
const paint: Paint = ({ ctx, w, h, t, x, y, a, b, glow }) => {
  const horizon = h * 0.42 + (y - h / 2) * 0.25,
    cx = w / 2 + (x - w / 2) * 0.35;
  glow(cx, horizon, h * 0.6, b, 0.55);
  const g = ctx.createLinearGradient(0, horizon, 0, h);
  g.addColorStop(0, b);
  g.addColorStop(1, a);
  ctx.strokeStyle = g;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let j = -22; j <= 22; j++) {
    ctx.moveTo(cx + j * 10, horizon);
    ctx.lineTo(cx + j * 170, h);
  }
  for (let j = 0; j < 15; j++) {
    const v = horizon + (h - horizon) * (((j + t * 0.65) % 15) / 15) ** 2;
    ctx.moveTo(0, v);
    ctx.lineTo(w, v);
  }
  ctx.stroke();
  glow(cx, horizon, 65, "#fffafa", 0.7);
};
export function GridMotionBackground(props: BackgroundProps) {
  return (
    <BackgroundStage
      paint={paint}
      color="#9364ff"
      accent="#ff7ecb"
      base="#0d0829"
      {...props}
    />
  );
}
