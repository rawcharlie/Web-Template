"use client";
import {
  BackgroundStage,
  type BackgroundProps,
  type Paint,
} from "@/components/backgrounds/aurora-background";
const paint: Paint = ({ ctx, w, h, t, x, y, a, b, random, glow }) => {
  glow(x, y, 280, a, 0.26);
  for (let i = 0; i < 160; i++) {
    ctx.fillStyle = i % 2 ? a : b;
    ctx.fillRect(random() * w, random() * h, 2, 2);
  }
  for (let i = 0; i < 16; i++) {
    const v = (random() * (h + 320) + t * (105 + random() * 190)) % (h + 320);
    const u = (random() * w - v * 0.74 + 2 * w) % w,
      dx = 80 + x * 0.08;
    const g = ctx.createLinearGradient(u, v, u + dx, v - 150);
    g.addColorStop(0, b);
    g.addColorStop(1, a + "00");
    ctx.strokeStyle = g;
    ctx.lineWidth = 2 + random() * 3;
    ctx.beginPath();
    ctx.moveTo(u, v);
    ctx.lineTo(u + dx, v - 150);
    ctx.stroke();
    glow(u, v, 17, b, 0.8);
  }
};
export function MeteorShowerBackground(props: BackgroundProps) {
  return (
    <BackgroundStage
      paint={paint}
      color="#5b8cff"
      accent="#8ef4ff"
      base="#050b21"
      {...props}
    />
  );
}
