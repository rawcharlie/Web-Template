"use client";
import {
  BackgroundStage,
  type BackgroundProps,
  type Paint,
} from "@/components/backgrounds/aurora-background";
const paint: Paint = ({ ctx, w, h, t, x, y, a, b, glow }) => {
  glow(x, y, h * 0.8, a, 0.32);
  for (let i = 0; i < 7; i++) {
    const c = i % 2 ? a : b;
    const grad = ctx.createLinearGradient(0, h * (0.18 + i * 0.1), 0, h);
    grad.addColorStop(0, c + "92");
    grad.addColorStop(1, c + "00");
    ctx.beginPath();
    for (let u = 0; u <= w; u += 4)
      ctx.lineTo(
        u,
        h *
          (0.33 +
            i * 0.09 +
            0.11 * Math.sin(u * 0.006 + i * 0.8 + t * 0.6) +
            0.04 * Math.sin(u * 0.013 - t * 0.4)) +
          (y - h / 2) * Math.exp(-Math.abs(u - x) / 200) * 0.38,
      );
    ctx.strokeStyle = c + "af";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
  }
};
export function WavesBackground(props: BackgroundProps) {
  return (
    <BackgroundStage
      paint={paint}
      color="#17d7ce"
      accent="#2862ec"
      base="#05142b"
      {...props}
    />
  );
}
