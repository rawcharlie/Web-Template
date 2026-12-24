"use client";
import {
  BackgroundStage,
  type BackgroundProps,
  type Paint,
} from "@/components/backgrounds/aurora-background";
const paint: Paint = ({ ctx, w, h, t, x, y, a, b, glow }) => {
  glow(x, y, 225, a, 0.32);
  for (let u = 15; u < w; u += 30)
    for (let v = 15; v < h; v += 30) {
      const d = Math.hypot(u - x, v - y),
        power = Math.exp(-d / 195);
      ctx.fillStyle = power > 0.4 ? b : a;
      ctx.beginPath();
      ctx.arc(
        u,
        v,
        1.6 + power * (8 + 5 * Math.cos(d * 0.04 - t * 2)),
        0,
        6.29,
      );
      ctx.fill();
    }
};
export function InteractiveGridBackground(props: BackgroundProps) {
  return (
    <BackgroundStage
      paint={paint}
      color="#38e7b6"
      accent="#f0ef98"
      base="#041f21"
      {...props}
    />
  );
}
