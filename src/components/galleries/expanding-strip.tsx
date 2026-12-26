"use client";
import {
  ArtworkBrowser,
  type GalleryProps,
} from "@/components/galleries/cover-flow";
export function ExpandingStrip(props: GalleryProps) {
  return <ArtworkBrowser kind="strip" {...props} />;
}
