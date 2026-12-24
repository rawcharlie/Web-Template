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
        { filter: "blur(12px)", opacity: 0, transform: "translateY(.28em)" },
        { filter: "blur(0)", opacity: 1, transform: "none" },
      ],
      {
        fill: "backwards",
        duration: ms * 0.6,
        delay: (ms * 0.4 * i) / parts.length,
        easing: "ease-out",
      },
    ),
  );
};
export function BlurText(props: TextProps) {
  return <TextStage {...props} mode="words" effect={run} />;
}
