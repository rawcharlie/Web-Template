"use client";
import {
  ArtworkBrowser,
  type GalleryProps,
} from "@/components/galleries/cover-flow";
export function ZoomCanvas(props: GalleryProps) {
  return <ArtworkBrowser kind="zoom" {...props} />;
}
