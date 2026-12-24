"use client";
import {
  TextStage,
  type Effect,
  type TextProps,
} from "@/components/text/split-text";
const run: Effect = (root, parts) => {
  function update() {
    const top = root.getBoundingClientRect().top;
    const progress = (innerHeight - top) / (innerHeight * 0.65);
    parts.forEach(
      (p, i) =>
        (p.style.opacity = String(
          Math.min(1, Math.max(0.32, progress * parts.length - i + 0.4)),
        )),
    );
  }
  update();
  window.addEventListener("scroll", update, true);
  window.addEventListener("resize", update);
  return () => {
    window.removeEventListener("scroll", update, true);
    window.removeEventListener("resize", update);
  };
};
export function ScrollReveal(props: TextProps) {
  return <TextStage {...props} mode="words" effect={run} />;
}
