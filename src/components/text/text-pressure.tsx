"use client";
import {
  TextStage,
  type Effect,
  type TextProps,
} from "@/components/text/split-text";
const run: Effect = (root, parts, ms) => {
  parts.forEach(
    (p) => (p.style.transition = "transform " + ms + "ms ease-out"),
  );
  function move(e: PointerEvent) {
    parts.forEach((p) => {
      const rect = p.getBoundingClientRect();
      const strength = Math.max(
        0,
        1 -
          Math.hypot(
            rect.x + rect.width / 2 - e.clientX,
            rect.y + rect.height / 2 - e.clientY,
          ) /
            110,
      );
      p.style.transform =
        "scale(" + (1 + strength * 0.12) + "," + (1 + strength * 0.65) + ")";
    });
  }
  function clear() {
    parts.forEach((p) => (p.style.transform = "none"));
  }
  root.addEventListener("pointermove", move);
  root.addEventListener("pointerleave", clear);
  root.addEventListener("pointerdown", move);
  root.addEventListener("pointerup", clear);
  return () => {
    root.removeEventListener("pointermove", move);
    root.removeEventListener("pointerleave", clear);
    root.removeEventListener("pointerdown", move);
    root.removeEventListener("pointerup", clear);
  };
};
export function TextPressure(props: TextProps) {
  return <TextStage {...props} mode="letters" effect={run} />;
}
