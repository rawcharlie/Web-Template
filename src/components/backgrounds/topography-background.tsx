"use client";
import {
  BackgroundStage,
  type BackgroundProps,
  type Paint,
} from "@/components/backgrounds/aurora-background";
const paint: Paint = ({ ctx, w, h, t, x, y, a, b, glow }) => {
  glow(x, y, 375, b, 0.36);
  for (let j = 0; j < 40; j++) {
    ctx.strokeStyle = j % 5 === 0 ? a : b + "90";
    ctx.lineWidth = j % 5 === 0 ? 2 : 1.3;
    ctx.beginPath();
    for (let i = 0; i <= 150; i++) {
      const angle = (i * Math.PI * 2) / 150;
      const r =
        (16 + j * 16) *
        (1 +
          0.13 * Math.sin(angle * 4 + t * 0.35 + j * 0.14) +
          0.07 * Math.cos(angle * 7 - t * 0.24));
      ctx.lineTo(
        w * 0.5 + (x - 500) * 0.27 + r * Math.cos(angle),
        h * 0.5 + (y - h * 0.5) * 0.32 + r * 0.77 * Math.sin(angle),
      );
    }
    ctx.closePath();
    ctx.stroke();
  }
};
export function TopographyBackground(props: BackgroundProps) {
  return (
    <BackgroundStage
      paint={paint}
      color="#98d69b"
      accent="#39a8bb"
      base="#062126"
      {...props}
    />
  );
}
