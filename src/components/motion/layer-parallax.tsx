"use client";
import { ScrollScene, type SceneProps } from "@/components/motion/scroll-zoom";
export function LayerParallax(props: SceneProps) {
  return <ScrollScene kind="parallax" {...props} />;
}
