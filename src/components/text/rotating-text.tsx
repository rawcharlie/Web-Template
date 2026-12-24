"use client";
import {
  TextStage,
  type Effect,
  type TextProps,
} from "@/components/text/split-text";
const run: Effect = (_root, parts, ms) => {
  if (parts.length === 1) return;
  parts.forEach((p, i) => {
    p.style.textAlign = "center";
    const span = 1 / parts.length;
    p.animate(
      [
        { transform: "translateY(.35em)", opacity: 0, offset: 0 },
        { transform: "none", opacity: 1, offset: 0.12 * span },
        { transform: "none", opacity: 1, offset: 0.86 * span },
        { transform: "translateY(-.35em)", opacity: 0, offset: span },
        { opacity: 0, offset: 1 },
      ],
      {
        duration: ms * parts.length,
        iterations: Infinity,
        delay: i * ms,
        fill: "backwards",
      },
    );
  });
};
export function RotatingText(props: TextProps) {
  return <TextStage {...props} mode="phrases" effect={run} />;
}
