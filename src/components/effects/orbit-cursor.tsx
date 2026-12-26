"use client";
import {
  PointerSurface,
  type PointerProps,
} from "@/components/effects/click-sparks";
export function OrbitCursor(props: PointerProps) {
  return <PointerSurface kind="orbit" {...props} />;
}
