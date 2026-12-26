"use client";
import {
  ArtworkBrowser,
  type GalleryProps,
} from "@/components/galleries/cover-flow";
export function LightboxGrid(props: GalleryProps) {
  return <ArtworkBrowser kind="lightbox" {...props} />;
}
