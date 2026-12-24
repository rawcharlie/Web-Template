import type { EffectId, GalleryId } from "@/studio/playground";
import { example } from "@/studio/generate";
import { BlobCursor } from "@/components/effects/blob-cursor";
import { SplashCursor } from "@/components/effects/splash-cursor";
import { RibbonTrail } from "@/components/effects/ribbon-trail";
import { SpotlightCursor } from "@/components/effects/spotlight-cursor";
import { CrosshairCursor } from "@/components/effects/crosshair-cursor";
import { MagnetLines } from "@/components/effects/magnet-lines";
import { MasonryGallery } from "@/components/galleries/masonry-gallery";
import { DomeGallery } from "@/components/galleries/dome-gallery";
import { ImageTrail } from "@/components/galleries/image-trail";
import { ParallaxGallery } from "@/components/galleries/parallax-gallery";
import { LensZoom } from "@/components/galleries/lens-zoom";
import { PixelTransition } from "@/components/galleries/pixel-transition";

export function CreativeSample({
  id,
  values,
}: {
  id: EffectId | GalleryId;
  values?: Record<string, string>;
}) {
  const p =
    values ??
    example({
      id,
      uid: "sample",
      props: {},
      space: 0,
      anchor: "",
      hidden: false,
    }).fields;

  switch (id) {
    case "blob-cursor":
      return (
        <BlobCursor
          color={p.color}
          size={p.size ? Number(p.size) : undefined}
          label={p.label}
        />
      );
    case "splash-cursor":
      return (
        <SplashCursor
          color={p.color}
          accent={p.accent}
          intensity={p.intensity ? Number(p.intensity) : undefined}
          label={p.label}
        />
      );
    case "ribbon-trail":
      return (
        <RibbonTrail
          color={p.color}
          width={p.width ? Number(p.width) : undefined}
          label={p.label}
        />
      );
    case "spotlight-cursor":
      return (
        <SpotlightCursor
          color={p.color}
          size={p.size ? Number(p.size) : undefined}
          label={p.label}
        />
      );
    case "crosshair-cursor":
      return <CrosshairCursor color={p.color} label={p.label} />;
    case "magnet-lines":
      return (
        <MagnetLines
          color={p.color}
          rows={p.rows ? Number(p.rows) : undefined}
          columns={p.columns ? Number(p.columns) : undefined}
        />
      );
    case "masonry-gallery":
      return <MasonryGallery title={p.title} />;
    case "dome-gallery":
      return <DomeGallery />;
    case "image-trail":
      return <ImageTrail color={p.color} label={p.label} />;
    case "parallax-gallery":
      return (
        <ParallaxGallery
          title={p.title}
          speed={p.speed ? Number(p.speed) : undefined}
        />
      );
    case "lens-zoom":
      return (
        <LensZoom
          title={p.title}
          zoom={p.zoom ? Number(p.zoom) : undefined}
          color={p.color}
        />
      );
    case "pixel-transition":
      return (
        <PixelTransition
          primaryLabel={p.primaryLabel}
          secondaryLabel={p.secondaryLabel}
          color={p.color}
        />
      );
  }
}
