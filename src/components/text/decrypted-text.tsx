"use client";
import {
  TextStage,
  type Effect,
  type TextProps,
} from "@/components/text/split-text";
const run: Effect = (_root, parts, ms) => {
  const original = parts.map((p) => p.textContent);
  const start = performance.now();
  const timer = setInterval(() => {
    const progress = (performance.now() - start) / ms;
    parts.forEach((p, i) => {
      p.textContent =
        i / parts.length < progress
          ? original[i]
          : "0123456789ABCDEF"[Math.floor(Math.random() * 16)];
    });
    if (progress >= 1) clearInterval(timer);
  }, 55);
  return () => {
    clearInterval(timer);
    parts.forEach((p, i) => (p.textContent = original[i]));
  };
};
export function DecryptedText(props: TextProps) {
  return <TextStage {...props} mode="letters" effect={run} />;
}
