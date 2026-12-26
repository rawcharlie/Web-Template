"use client";
import {
  PointerSurface,
  type PointerProps,
} from "@/components/effects/click-sparks";
export function InkRipple(props: PointerProps) {
  return <PointerSurface kind="ripple" {...props} />;
}
