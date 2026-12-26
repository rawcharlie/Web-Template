"use client";
import { ScrollScene, type SceneProps } from "@/components/motion/scroll-zoom";
export function MaskReveal(props: SceneProps) {
  return <ScrollScene kind="mask" {...props} />;
}
