"use client";
import {
  BackgroundStage,
  type BackgroundProps,
  type Paint,
} from "@/components/backgrounds/aurora-background";
const paint: Paint = ({ ctx, w, h, t, x, y, a, b, glow }) => {
  glow(x, y, 420, b, 0.23);
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, a);
  g.addColorStop(1, b);
  ctx.strokeStyle = g;
  ctx.lineWidth = 1.45;
  for (let k = 0; k < 38; k++) {
    ctx.beginPath();
    for (let u = 0; u <= w; u += 5) {
      const v =
        h *
        (0.5 +
          0.21 * Math.sin(u * 0.008 + t * 0.6 + k * 0.065) +
          0.12 * Math.cos(u * 0.005 - t * 0.45 - k * 0.041) +
          (k - 19) * 0.006);
      ctx.lineTo(u, v + (y - h / 2) * Math.exp(-Math.abs(u - x) / 240) * 0.65);
    }
    ctx.stroke();
  }
};
export function FloatingLinesBackground(props: BackgroundProps) {
  return (
    <BackgroundStage
      paint={paint}
      color="#b884ff"
      accent="#52dce0"
      base="#090721"
      {...props}
    />
  );
}
