"use client";
import {
  BackgroundStage,
  type BackgroundProps,
  type Paint,
} from "@/components/backgrounds/aurora-background";
const paint: Paint = ({ ctx, w, h, t, x, y, a, b, random, glow }) => {
  glow(x, y, 320, a, 0.22);
  const nodes = Array.from({ length: 58 }, () => [
    random() * w + Math.cos(random() * 6 + t * 0.35) * 45,
    random() * h + Math.sin(random() * 6 + t * 0.4) * 55,
  ]);
  nodes.push([x, y]);
  nodes.forEach(([u, v], i) => {
    for (let j = i + 1; j < nodes.length; j++) {
      const [r, s] = nodes[j],
        d = Math.hypot(u - r, v - s);
      if (d > 158) continue;
      ctx.strokeStyle = d < 80 ? a + "70" : b + "38";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(u, v);
      ctx.lineTo(r, s);
      ctx.stroke();
    }
    ctx.fillStyle = i % 3 ? a : b;
    ctx.beginPath();
    ctx.arc(u, v, (i % 4) + 1, 0, 6.29);
    ctx.fill();
  });
};
export function ParticlesBackground(props: BackgroundProps) {
  return (
    <BackgroundStage
      paint={paint}
      color="#4fcaff"
      accent="#a297ff"
      base="#07182d"
      {...props}
    />
  );
}
