"use client";
import {
  BackgroundStage,
  type BackgroundProps,
  type Paint,
} from "@/components/backgrounds/aurora-background";
const paint: Paint = ({ h, t, x, y, a, b, glow }) => {
  glow(x, y, 610, b, 0.85);
  for (let j = 0; j < 5; j++)
    glow(
      500 + 400 * Math.cos(j * 1.8 + t * 0.27),
      h * (0.5 + 0.48 * Math.sin(j * 2 + t * 0.35)),
      550,
      j % 2 ? a : b,
      0.92,
    );
};
export function GradientMeshBackground(props: BackgroundProps) {
  return (
    <BackgroundStage
      paint={paint}
      color="#ff8068"
      accent="#9164fa"
      base="#251538"
      {...props}
    />
  );
}
