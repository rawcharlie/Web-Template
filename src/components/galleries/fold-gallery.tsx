"use client";
import {
  ArtworkBrowser,
  type GalleryProps,
} from "@/components/galleries/cover-flow";
export function FoldGallery(props: GalleryProps) {
  return <ArtworkBrowser kind="fold" {...props} />;
}
