"use client";
import {
  TextStage,
  type Effect,
  type TextProps,
} from "@/components/text/split-text";
const run: Effect = (root, parts, ms) => {
  if (parts.length === 1) {
    root.animate([{ filter: "blur(5px)" }, { filter: "blur(0)" }], {
      duration: ms,
    });
    return;
  }
  parts.forEach((p, i) => {
    const span = 1 / parts.length;
    p.style.outlineOffset = ".05em";
    p.animate(
      [
        { filter: "blur(0)", outline: "2px solid currentColor", offset: 0 },
        {
          filter: "blur(0)",
          outline: "2px solid currentColor",
          offset: span * 0.8,
        },
        { filter: "blur(2px)", outline: "2px solid transparent", offset: span },
        {
          filter: "blur(2px)",
          outline: "2px solid transparent",
          offset: 1 - span * 0.18,
        },
        { filter: "blur(0)", outline: "2px solid currentColor", offset: 1 },
      ],
      {
        iterations: Infinity,
        duration: ms * parts.length,
        delay: -ms * (parts.length - i),
      },
    );
  });
};
export function TrueFocus(props: TextProps) {
  return <TextStage {...props} mode="words" effect={run} />;
}
