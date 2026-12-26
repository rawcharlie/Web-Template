"use client";
import {
  ArtworkBrowser,
  type GalleryProps,
} from "@/components/galleries/cover-flow";
export function FilmReel(props: GalleryProps) {
  return <ArtworkBrowser kind="reel" {...props} />;
}
