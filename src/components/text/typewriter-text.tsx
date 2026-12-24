"use client";
import {
  TextStage,
  type Effect,
  type TextProps,
} from "@/components/text/split-text";
const run: Effect = (_root, parts, ms) => {
  parts.forEach((p, i) => {
    p.animate([{ opacity: 0 }, { opacity: 1 }], {
      delay: (i * ms) / parts.length,
      duration: 1,
      fill: "backwards",
    });
    p.animate(
      [
        { boxShadow: ".05em 0 currentColor" },
        { boxShadow: ".05em 0 currentColor" },
      ],
      { duration: ms / parts.length, delay: (i * ms) / parts.length },
    );
  });
};
export function TypewriterText(props: TextProps) {
  return <TextStage {...props} mode="letters" effect={run} />;
}
