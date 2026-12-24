"use client";
import {
  TextStage,
  type Effect,
  type TextProps,
} from "@/components/text/split-text";
const run: Effect = (root, parts, ms) => {
  const p = parts[0],
    c = getComputedStyle(root).color;
  Object.assign(p.style, {
    backgroundImage:
      "linear-gradient(110deg," + c + ",#e960ac,#19b9be," + c + ")",
    backgroundSize: "300% 100%",
    backgroundClip: "text",
    color: "transparent",
  });
  p.animate(
    [{ backgroundPosition: "0% 50%" }, { backgroundPosition: "100% 50%" }],
    { duration: ms, iterations: Infinity, direction: "alternate" },
  );
};
export function GradientText(props: TextProps) {
  return <TextStage {...props} mode="line" effect={run} />;
}
