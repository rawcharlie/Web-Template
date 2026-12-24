"use client";
import {
  TextStage,
  type Effect,
  type TextProps,
} from "@/components/text/split-text";
const run: Effect = (_root, parts, ms) => {
  parts.forEach((p, i) =>
    p.animate(
      [
        { transform: "translateY(0)" },
        { transform: "translateY(-.25em)", offset: 0.25 },
        { transform: "translateY(0)", offset: 0.5 },
        { transform: "translateY(0)" },
      ],
      {
        duration: ms,
        iterations: Infinity,
        delay: -ms + (i * ms) / parts.length,
        easing: "ease-in-out",
      },
    ),
  );
};
export function WaveText(props: TextProps) {
  return <TextStage {...props} mode="letters" effect={run} />;
}
