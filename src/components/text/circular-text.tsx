"use client";
import {
  TextStage,
  type Effect,
  type TextProps,
  letters,
} from "@/components/text/split-text";
const run: Effect = (root, parts, ms, text) => {
  const size = parseFloat(getComputedStyle(root).fontSize);
  const d = Math.min(
    size * 6,
    root.parentElement?.parentElement?.clientWidth || size * 6,
  );
  Object.assign(root.style, {
    width: d + "px",
    height: d + "px",
    verticalAlign: "middle",
  });
  const glyphs = letters(text);
  const ring = document.createElement("span");
  Object.assign(ring.style, {
    position: "absolute",
    inset: "0",
    fontSize: Math.min(size * 0.55, (d * 3) / glyphs.length) + "px",
  });
  glyphs.forEach((char, i) => {
    const el = document.createElement("span");
    el.textContent = char;
    Object.assign(el.style, {
      position: "absolute",
      left: "50%",
      top: 0,
      height: "100%",
      transform:
        "translateX(-50%) rotate(" + (360 * i) / glyphs.length + "deg)",
    });
    ring.append(el);
  });
  parts[0].style.display = "none";
  root.append(ring);
  ring.animate(
    [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
    { duration: ms, iterations: Infinity },
  );
  return () => ring.remove();
};
export function CircularText(props: TextProps) {
  return <TextStage {...props} mode="line" effect={run} />;
}
