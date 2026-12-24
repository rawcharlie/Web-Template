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
      "linear-gradient(110deg," + c + " 40%,white 50%," + c + " 60%)",
    backgroundClip: "text",
    backgroundSize: "260% 100%",
    color: "transparent",
  });
  p.animate(
    [{ backgroundPosition: "100% 50%" }, { backgroundPosition: "0% 50%" }],
    { duration: ms, iterations: Infinity, easing: "ease-in-out" },
  );
};
export function ShinyText(props: TextProps) {
  return <TextStage {...props} mode="line" effect={run} />;
}
