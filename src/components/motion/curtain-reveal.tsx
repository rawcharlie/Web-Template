"use client";
import { ScrollScene, type SceneProps } from "@/components/motion/scroll-zoom";
export function CurtainReveal(props: SceneProps) {
  return <ScrollScene kind="curtain" {...props} />;
}
