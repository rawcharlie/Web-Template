"use client";
import { ScrollScene, type SceneProps } from "@/components/motion/scroll-zoom";
export function ScrollRotation(props: SceneProps) {
  return <ScrollScene kind="rotation" {...props} />;
}
