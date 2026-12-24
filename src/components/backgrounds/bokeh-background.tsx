"use client";
import {
  BackgroundStage,
  type BackgroundProps,
  type Paint,
} from "@/components/backgrounds/aurora-background";
const paint: Paint = ({ ctx, w, h, t, x, y, a, b, random, glow }) => {
  glow(x, y, 400, a, 0.28);
  for (let j = 0; j < 32; j++) {
    const u = random() * w + Math.sin(t * 0.36 + j) * 58,
      v =
        h +
        95 -
        ((random() * (h + 190) + t * (12 + random() * 24)) % (h + 190)),
      r = 12 + random() * 72;
    const c = j % 2 ? b : a;
    glow(u, v, r * 1.12, c, 0.36);
    ctx.strokeStyle = c + "46";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(u, v, r * 0.91, 0, 6.29);
    ctx.stroke();
  }
};
export function BokehBackground(props: BackgroundProps) {
  return (
    <BackgroundStage
      paint={paint}
      color="#ffa95e"
      accent="#dd5899"
      base="#220b1e"
      {...props}
    />
  );
}
