"use client";
import {
  PointerSurface,
  type PointerProps,
} from "@/components/effects/click-sparks";
export function PixelTrail(props: PointerProps) {
  return <PointerSurface kind="pixel" {...props} />;
}
