"use client";
import {
  BackgroundStage,
  type BackgroundProps,
  type Paint,
} from "@/components/backgrounds/aurora-background";
type Shader = (u: number, v: number, t: number) => number;
export function shader(field: Shader): Paint {
  let buffer: HTMLCanvasElement | undefined;
  return ({ ctx, w, h, t, x, y, a, b }) => {
    buffer ??= document.createElement("canvas");
    if (buffer.width !== 224) {
      buffer.width = 224;
      buffer.height = 144;
    }
    const off = buffer.getContext("2d");
    if (!off) return;
    const image = off.createImageData(224, 144);
    const rgb = (c: string) =>
      [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
    const first = rgb(a),
      second = rgb(b);
    for (let j = 0; j < 144; j++)
      for (let i = 0; i < 224; i++) {
        const u = i / 224 + (x / w - 0.5) * 0.28,
          v = j / 144 + (y / h - 0.5) * 0.28;
        const f = field(u, v, t),
          mix = Math.max(0, Math.min(1, 0.55 + f * 0.6));
        const index = (j * 224 + i) * 4;
        for (let k = 0; k < 3; k++)
          image.data[index + k] = first[k] * mix + second[k] * (1 - mix);
        image.data[index + 3] = Math.min(255, Math.abs(f) * 255);
      }
    off.putImageData(image, 0, 0);
    ctx.drawImage(buffer, 0, 0, w, h);
  };
}
const paint = shader((u, v, t) => {
  const fold =
    Math.sin(u * 10 + t * 0.38 + Math.sin(v * 6 + t * 0.54)) * 0.76 +
    Math.sin(u * 4 - v * 3 + t * 0.26);
  return (
    0.18 +
    0.78 *
      Math.pow(Math.abs(Math.cos(fold * 2.6 + v * 4)), 5) *
      Math.sin(fold * 2.6 + v * 4 + 0.95)
  );
});
export function SilkBackground(props: BackgroundProps) {
  return (
    <BackgroundStage
      paint={paint}
      color="#ce8fff"
      accent="#8376fd"
      base="#140b23"
      {...props}
    />
  );
}
