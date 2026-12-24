"use client";
import {
  TextStage,
  type Effect,
  type TextProps,
} from "@/components/text/split-text";
const run: Effect = (_root, parts, ms) => {
  parts.forEach((p, i) => {
    Object.assign(p.style, {
      backgroundImage: "linear-gradient(currentColor,currentColor)",
      backgroundRepeat: "no-repeat",
      backgroundPosition: "left bottom",
      backgroundSize: "100% .09em",
    });
    p.animate(
      [{ backgroundSize: "0% .09em" }, { backgroundSize: "100% .09em" }],
      {
        duration: ms / parts.length,
        delay: (ms * i) / parts.length,
        fill: "backwards",
        easing: "ease-out",
      },
    );
  });
};
export function HighlightText(props: TextProps) {
  return <TextStage {...props} mode="words" effect={run} />;
}
