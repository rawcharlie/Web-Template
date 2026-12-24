"use client";
import {
  TextStage,
  type Effect,
  type TextProps,
} from "@/components/text/split-text";
const run: Effect = (root, _parts, ms) => {
  root.animate(
    [
      { textShadow: "none" },
      { textShadow: "none", offset: 0.65 },
      {
        textShadow: "-.06em 0 #19cce6,.06em 0 #f43f84",
        transform: "skewX(-8deg)",
        offset: 0.68,
      },
      {
        transform: "skewX(4deg)",
        textShadow: ".04em 0 #19cce6,-.04em 0 #f43f84",
        offset: 0.74,
      },
      { textShadow: "none", transform: "none", offset: 0.8 },
      { textShadow: "none" },
    ],
    { duration: Math.max(ms, 1500), iterations: Infinity },
  );
};
export function GlitchText(props: TextProps) {
  return <TextStage {...props} mode="line" effect={run} />;
}
