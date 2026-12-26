export const backgroundIds = [
  "aurora-background",
  "galaxy-background",
  "particles-background",
  "silk-background",
  "liquid-ether-background",
  "light-rays-background",
  "dark-veil-background",
  "waves-background",
  "grid-motion-background",
  "floating-lines-background",
  "gradient-mesh-background",
  "interactive-grid-background",
  "meteor-shower-background",
  "bokeh-background",
  "topography-background",
] as const;
export type BackgroundId = (typeof backgroundIds)[number];
export function isBackground(id: string): id is BackgroundId {
  return backgroundIds.some((x) => x === id);
}
export const textIds = [
  "split-text",
  "blur-text",
  "gradient-text",
  "shiny-text",
  "decrypted-text",
  "rotating-text",
  "glitch-text",
  "circular-text",
  "scroll-reveal",
  "text-pressure",
  "particle-text",
  "true-focus",
  "typewriter-text",
  "wave-text",
  "highlight-text",
] as const;
export type TextId = (typeof textIds)[number];
export function isTextEffect(id: string): id is TextId {
  return textIds.some((x) => x === id);
}
export const interactiveCardIds = [
  "spotlight-card",
  "tilt-card",
  "holographic-card",
  "border-glow-card",
  "flip-card",
  "glass-card",
  "pixel-card",
  "stack-card",
  "orbit-card",
  "accordion-card",
] as const;
export type InteractiveCardId = (typeof interactiveCardIds)[number];
export function isInteractiveCard(id: string): id is InteractiveCardId {
  return interactiveCardIds.some((x) => x === id);
}
export const interactiveButtonIds = [
  "magnetic-button",
  "shimmer-button",
  "border-beam-button",
  "liquid-button",
  "ripple-button",
  "spark-button",
  "spring-button",
  "morph-button",
  "slide-button",
  "split-button",
] as const;
export type InteractiveButtonId = (typeof interactiveButtonIds)[number];
export function isInteractiveButton(id: string): id is InteractiveButtonId {
  return interactiveButtonIds.some((x) => x === id);
}
export const effectIds = [
  "click-sparks",
  "pixel-trail",
  "orbit-cursor",
  "ink-ripple",
  "blob-cursor",
  "splash-cursor",
  "ribbon-trail",
  "spotlight-cursor",
  "crosshair-cursor",
  "magnet-lines",
] as const;
export type EffectId = (typeof effectIds)[number];
export function isEffect(id: string): id is EffectId {
  return effectIds.some((x) => x === id);
}
export const galleryIds = [
  "cover-flow",
  "expanding-strip",
  "lightbox-grid",
  "film-reel",
  "fold-gallery",
  "zoom-canvas",
  "masonry-gallery",
  "dome-gallery",
  "image-trail",
  "parallax-gallery",
  "lens-zoom",
  "pixel-transition",
] as const;
export type GalleryId = (typeof galleryIds)[number];
export function isGallery(id: string): id is GalleryId {
  return galleryIds.some((x) => x === id);
}
export const motionIds = [
  "scroll-zoom",
  "horizontal-chapters",
  "mask-reveal",
  "progress-timeline",
  "layer-parallax",
  "curtain-reveal",
  "scroll-rotation",
  "scroll-reveal-box",
  "scroll-velocity-marquee",
  "sticky-scroll-reveal",
  "page-transition",
  "scroll-stack",
] as const;
export type MotionId = (typeof motionIds)[number];
export function isMotion(id: string): id is MotionId {
  return motionIds.some((x) => x === id);
}
export const creativeNavIds = [
  "bubble-menu",
  "staggered-menu",
  "command-menu",
  "rail-navigation",
  "card-navigation",
  "chapter-navigation",
  "magnetic-dock",
  "gooey-nav",
  "spotlight-tabs",
  "radial-menu",
] as const;
export type CreativeNavId = (typeof creativeNavIds)[number];
export function isCreativeNav(id: string): id is CreativeNavId {
  return creativeNavIds.some((x) => x === id);
}
export const threeIds = [
  "webgl-shader-orb",
  "particle-globe-3d",
  "cube-matrix-3d",
  "terrain-mesh-3d",
] as const;
export type ThreeId = (typeof threeIds)[number];
export function isThree(id: string): id is ThreeId {
  return threeIds.some((x) => x === id);
}
export const playgroundIds = [
  ...backgroundIds,
  ...textIds,
  ...interactiveCardIds,
  ...interactiveButtonIds,
  ...effectIds,
  ...galleryIds,
  ...motionIds,
  ...creativeNavIds,
  ...threeIds,
  "animated-counter",
  "fade-in",
  "stagger-list",
  "button",
  "badge",
  "progress",
] as const;
export type PlaygroundId = (typeof playgroundIds)[number];
export function supportsPlayground(id: string): id is PlaygroundId {
  return playgroundIds.some((value) => value === id);
}

export type RangeSpec = {
  min: number;
  max: number;
  step: number;
  unit?: string;
};
const seconds = { min: 0, max: 3, step: 0.05, unit: "s" };
export const ranges: Partial<Record<PlaygroundId, Record<string, RangeSpec>>> =
  {
    ...Object.fromEntries(
      textIds.map((id) => [
        id,
        {
          fontSize: { min: 20, max: 120, step: 1, unit: "px" },
          duration: {
            min: id === "glitch-text" ? 1.5 : 0.1,
            max: id === "circular-text" ? 40 : 10,
            step: 0.05,
            unit: "s",
          },
        },
      ]),
    ),
    ...Object.fromEntries(
      backgroundIds.map((id) => [
        id,
        {
          speed: { min: 0, max: 3, step: 0.05, unit: "×" },
          intensity: { min: 0, max: 100, step: 1, unit: "%" },
        },
      ]),
    ),
    ...Object.fromEntries(
      [...interactiveCardIds, ...interactiveButtonIds].map((id) => [
        id,
        {
          duration: { min: 0.15, max: 2, step: 0.05, unit: "s" },
        },
      ]),
    ),
    "blob-cursor": { size: { min: 48, max: 180, step: 4, unit: "px" } },
    "splash-cursor": { intensity: { min: 20, max: 140, step: 5, unit: "%" } },
    "ribbon-trail": { width: { min: 4, max: 32, step: 1, unit: "px" } },
    "spotlight-cursor": { size: { min: 120, max: 360, step: 10, unit: "px" } },
    "magnet-lines": {
      rows: { min: 3, max: 8, step: 1 },
      columns: { min: 4, max: 12, step: 1 },
    },
    "parallax-gallery": { speed: { min: 8, max: 48, step: 2, unit: "px" } },
    "lens-zoom": { zoom: { min: 1.4, max: 4, step: 0.2, unit: "×" } },
    "scroll-reveal-box": {
      duration: { min: 0.15, max: 2, step: 0.05, unit: "s" },
      distance: { min: 0, max: 100, step: 4, unit: "px" },
    },
    "scroll-velocity-marquee": {
      speed: { min: 4, max: 40, step: 1, unit: "s" },
    },
    "page-transition": {
      duration: { min: 0.15, max: 1.5, step: 0.05, unit: "s" },
    },
    ...Object.fromEntries(
      threeIds.map((id) => [
        id,
        {
          speed: { min: 0, max: 3, step: 0.1, unit: "×" },
          ...(id === "particle-globe-3d"
            ? { count: { min: 40, max: 300, step: 10 } }
            : {}),
        },
      ]),
    ),
    "animated-counter": {
      value: { min: 0, max: 10000, step: 1 },
      duration: { ...seconds, min: 0.1, max: 5 },
    },
    "fade-in": {
      delay: seconds,
      duration: { ...seconds, min: 0.1 },
      distance: { min: 0, max: 160, step: 1, unit: "px" },
    },
    "stagger-list": { staggerDelay: seconds, initialDelay: seconds },
    progress: { value: { min: 0, max: 100, step: 1, unit: "%" } },
  };
export function bounded(value: string, fallback: string, range: RangeSpec) {
  const n = Number(value);
  return Number.isFinite(n) && value.trim()
    ? Math.min(range.max, Math.max(range.min, n))
    : Number(fallback);
}
export function counterStyle(props: Record<string, string>) {
  return {
    fontSize: bounded(props.fontSize ?? "", "72", {
      min: 20,
      max: 120,
      step: 1,
    }),
    fontWeight: 700,
    lineHeight: 1.1,
    letterSpacing: "-0.05em",
    color: /^#[0-9a-f]{6}$/i.test(props.color) ? props.color : "#5085ff",
  };
}
