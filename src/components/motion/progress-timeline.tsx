"use client";
import { ScrollScene, type SceneProps } from "@/components/motion/scroll-zoom";
export function ProgressTimeline(props: SceneProps) {
  return <ScrollScene kind="timeline" {...props} />;
}
