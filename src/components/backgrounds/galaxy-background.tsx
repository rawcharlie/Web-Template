"use client";
import {
  BackgroundStage,
  type BackgroundProps,
  type Paint,
} from "@/components/backgrounds/aurora-background";
const paint: Paint = ({ ctx, w, h, t, x, y, a, b, random, glow }) => {
  const cx = w * 0.5 + (x - w * 0.5) * 0.25,
    cy = h * 0.5 + (y - h * 0.5) * 0.25;
  glow(cx, cy, h * 0.62, a, 0.65);
  ctx.translate(cx, cy);
  ctx.rotate(-0.35);
  for (let i = 0; i < 1100; i++) {
    const r = random() * 620,
      angle = (i % 3) * 2.094 + r * 0.009 + t * 0.08 + random() * 0.72;
    const dx = r * Math.cos(angle) + (random() - 0.5) * 60,
      dy = r * Math.sin(angle) * 0.46 + (random() - 0.5) * 46;
    ctx.fillStyle = random() > 0.65 ? b : a;
    const s = 0.6 + random() * 3;
    ctx.fillRect(dx, dy, s, s);
  }
  glow(0, 0, 130, b, 0.9);
  glow(0, 0, 48, "#ffffff", 1);
};
export function GalaxyBackground(props: BackgroundProps) {
  return (
    <BackgroundStage
      paint={paint}
      color="#9874ff"
      accent="#ffb792"
      base="#090623"
      {...props}
    />
  );
}
