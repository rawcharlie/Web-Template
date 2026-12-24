import { REGISTRY_ITEMS, getItemHref } from "@/registry";
import type { LibraryItemMetadata } from "@/types";

export interface DiscoveryRecommendation {
  items: LibraryItemMetadata[];
  dependencies: string[];
  installCommand: string;
  npmCommand: string;
}

const INTENT_EXPANSIONS: Record<string, string[]> = {
  dashboard: ["kpi-metric-grid", "dashboard-shell-block", "activity-feed", "kanban-board", "data-table"],
  saas: ["ai-saas-launch", "comparison-pricing", "bento-spotlight", "kpi-metric-grid", "newsletter-hero-cta"],
  portfolio: ["portrait-hero", "magnetic-button", "tilt-card", "masonry-gallery", "interactive-studio-showcase"],
  "3d": ["webgl-shader-orb", "particle-globe-3d", "cube-matrix-3d", "terrain-mesh-3d", "tilt-card"],
  webgl: ["webgl-shader-orb", "particle-globe-3d", "terrain-mesh-3d"],
  cursor: ["blob-cursor", "splash-cursor", "ribbon-trail", "spotlight-cursor", "crosshair-cursor", "magnet-lines"],
  gallery: ["masonry-gallery", "dome-gallery", "image-trail", "parallax-gallery", "lens-zoom", "pixel-transition"],
  pricing: ["comparison-pricing", "pricing-tiers", "pricing-switch"],
  navigation: ["magnetic-dock", "gooey-nav", "spotlight-tabs", "radial-menu", "pill-navbar", "mega-navbar"],
  hero: ["centered-hero", "split-hero", "gradient-hero", "portrait-hero", "aurora-background"],
  text: ["split-text", "blur-text", "gradient-text", "decrypted-text", "typewriter-text"],
  shader: ["aurora-background", "silk-background", "liquid-ether-background", "webgl-shader-orb"],
  button: ["magnetic-button", "shimmer-button", "border-beam-button", "liquid-button", "spark-button"],
  card: ["spotlight-card", "tilt-card", "holographic-card", "border-glow-card", "glass-card"],
};

export function recommendComponents(
  intent: string,
  limit = 6,
  origin = "",
): DiscoveryRecommendation {
  const normalized = intent.trim().toLowerCase();
  const tokens = normalized.split(/[\s,]+/).filter((t) => t.length > 1);

  const boostedIds = new Set<string>();
  for (const token of tokens) {
    for (const [key, ids] of Object.entries(INTENT_EXPANSIONS)) {
      if (key.includes(token) || token.includes(key)) {
        ids.forEach((id) => boostedIds.add(id));
      }
    }
  }

  const scored = REGISTRY_ITEMS.map((item) => {
    let score = boostedIds.has(item.id) ? 6 : 0;
    const name = item.name.toLowerCase();
    const desc = item.description.toLowerCase();
    const tags = item.tags.join(" ").toLowerCase();
    const cat = item.category.toLowerCase();

    for (const token of tokens) {
      if (item.id.includes(token)) score += 4;
      if (name.includes(token)) score += 4;
      if (cat.includes(token)) score += 3;
      if (tags.includes(token)) score += 3;
      if (desc.includes(token)) score += 1;
    }
    if (tokens.length === 0 && item.featured) score += 2;
    return { item, score };
  })
    .filter((entry) => (tokens.length === 0 ? entry.item.featured : entry.score > 0))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.item);

  const items =
    scored.length > 0
      ? scored
      : REGISTRY_ITEMS.filter((item) => item.featured).slice(0, limit);

  const depSet = new Set<string>();
  for (const item of items) {
    for (const dep of item.dependencies) depSet.add(dep);
  }
  const dependencies = [...depSet].sort();

  const prefix = origin ? `${origin}/r/` : "/r/";
  const installCommand = `npx shadcn@latest add ${items
    .map((item) => `${prefix}${item.id}.json`)
    .join(" ")}`;
  const npmCommand =
    dependencies.length > 0
      ? `npm install ${dependencies.join(" ")}`
      : "No extra npm packages required";

  return { items, dependencies, installCommand, npmCommand };
}

export function getComponentHref(item: LibraryItemMetadata): string {
  return getItemHref(item);
}
