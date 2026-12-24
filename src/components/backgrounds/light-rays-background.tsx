"use client";
import {
  BackgroundStage,
  type BackgroundProps,
  type Paint,
} from "@/components/backgrounds/aurora-background";
const paint: Paint = ({ ctx, w, h, t, x, y, a, b, random, glow }) => {
  const origin = x * 0.75 + w * 0.125;
  glow(origin, 0, h * 0.8, a, 0.75);
  ctx.translate(origin, -h * 0.16);
  for (let i = 0; i < 42; i++) {
    ctx.save();
    ctx.rotate(
      (random() - 0.5) * 1.95 +
        0.15 * Math.sin(t * 0.38 + i) +
        0.25 * (y / h - 0.5),
    );
    const len = h * (0.65 + random() * 0.7),
      width = 12 + random() * 64;
    const g = ctx.createLinearGradient(0, 0, 0, len);
    g.addColorStop(0, i % 3 ? a + "9a" : b + "90");
    g.addColorStop(1, a + "00");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(width, len);
    ctx.lineTo(-width, len);
    ctx.fill();
    ctx.restore();
  }
};
export function LightRaysBackground(props: BackgroundProps) {
  return (
    <BackgroundStage
      paint={paint}
      color="#fdd58b"
      accent="#ff946d"
      base="#1b1012"
      {...props}
    />
  );
}
