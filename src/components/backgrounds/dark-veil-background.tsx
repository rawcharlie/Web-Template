"use client";
import {
  BackgroundStage,
  type BackgroundProps,
} from "@/components/backgrounds/aurora-background";
import { shader } from "@/components/backgrounds/silk-background";
const paint = shader((u, v, t) => {
  const warp =
    0.24 * Math.sin(4 * u + t * 0.6) + 0.12 * Math.cos(v * 6 + t * 0.33);
  const band = Math.sin((v + warp) * 6 + u * 3 - t * 0.37);
  return (
    Math.pow(Math.max(0, band), 3) *
      (0.4 + 0.18 * Math.cos(35 * u + t) + 0.15 * Math.sin(v * 180)) -
    0.08
  );
});
export function DarkVeilBackground(props: BackgroundProps) {
  return (
    <BackgroundStage
      paint={paint}
      color="#7357ef"
      accent="#2adeef"
      base="#050410"
      {...props}
    />
  );
}
