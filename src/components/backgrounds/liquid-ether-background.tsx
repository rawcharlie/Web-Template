"use client";
import {
  BackgroundStage,
  type BackgroundProps,
} from "@/components/backgrounds/aurora-background";
import { shader } from "@/components/backgrounds/silk-background";
const paint = shader((u, v, t) => {
  const r = Math.sin(7 * u + t * 0.47 + Math.sin(6 * v - t * 0.41)),
    s = Math.cos(6 * v - t * 0.34 + Math.cos(5 * u + t * 0.55));
  return Math.sin(r * 2.2 + s * 1.7 + t * 0.26) * 0.46 + (r + s) * 0.31;
});
export function LiquidEtherBackground(props: BackgroundProps) {
  return (
    <BackgroundStage
      paint={paint}
      color="#3678ff"
      accent="#ff58b3"
      base="#100d30"
      {...props}
    />
  );
}
