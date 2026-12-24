"use client";
import {
  TextStage,
  type Effect,
  type TextProps,
} from "@/components/text/split-text";
const run: Effect = (root, parts, ms) => {
  const part = parts[0];
  const w = root.offsetWidth,
    h = root.offsetHeight;
  if (!w || !h || w * h > 1500000) return;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const style = getComputedStyle(part);
  ctx.fillStyle = style.color;
  ctx.font = style.fontWeight + " " + style.fontSize + " " + style.fontFamily;
  ctx.textBaseline = "middle";
  ctx.letterSpacing = style.letterSpacing;
  for (const word of parts) {
    ctx.fillText(
      word.textContent ?? "",
      word.offsetLeft,
      word.offsetTop + word.offsetHeight * 0.52,
      word.offsetWidth,
    );
  }
  const pixels = ctx.getImageData(0, 0, w, h).data;
  const dots: { x: number; y: number; dx: number; dy: number }[] = [];
  const step = Math.max(2, Math.ceil(Math.sqrt((w * h) / 16000)));
  for (let y = 0; y < h; y += step)
    for (let x = 0; x < w; x += step)
      if (pixels[(y * w + x) * 4 + 3] > 100)
        dots.push({
          x,
          y,
          dx: (Math.random() - 0.5) * w,
          dy: (Math.random() - 0.5) * h,
        });
  if (!dots.length) return;
  Object.assign(canvas.style, {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
  });
  root.append(canvas);
  parts.forEach((word) => (word.style.opacity = "0"));
  const start = performance.now();
  let frame = 0;
  function draw(now: number) {
    if (!ctx) return;
    const t = Math.min(1, (now - start) / ms);
    ctx.clearRect(0, 0, w, h);
    const offset = (1 - t) ** 3;
    for (const d of dots)
      ctx.fillRect(
        d.x + d.dx * offset,
        d.y + d.dy * offset,
        step * 0.88,
        step * 0.88,
      );
    const blend = Math.max(0, (t - 0.76) / 0.24);
    canvas.style.opacity = String(1 - blend);
    parts.forEach((word) => (word.style.opacity = String(blend)));
    if (t < 1) frame = requestAnimationFrame(draw);
    else canvas.remove();
  }
  frame = requestAnimationFrame(draw);
  return () => {
    cancelAnimationFrame(frame);
    canvas.remove();
  };
};
export function ParticleText(props: TextProps) {
  return <TextStage {...props} mode="words" effect={run} />;
}
