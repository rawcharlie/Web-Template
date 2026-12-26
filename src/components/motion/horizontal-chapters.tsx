"use client";
import { ScrollScene, type SceneProps } from "@/components/motion/scroll-zoom";
export function HorizontalChapters(props: SceneProps) {
  return <ScrollScene kind="horizontal" {...props} />;
}
