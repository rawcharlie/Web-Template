import type { LibraryItemMetadata } from "@/types";

const families: Record<string, string[]> = {
  Navbar: [
    "minimal-navbar",
    "centered-logo-navbar",
    "transparent-hero-navbar",
    "responsive-mobile-navbar",
    "dropdown-navbar",
    "pill-navbar",
    "mega-navbar",
  ],
  Footer: ["multi-column-footer", "minimal-footer", "newsletter-footer"],
  Hero: ["centered-hero", "split-hero", "gradient-hero"],
  Testimonials: ["testimonials-grid", "featured-testimonial"],
  Restaurant: ["restaurant-cafe", "restaurant-whatsapp"],
};
const familyById = new Map(
  Object.entries(families).flatMap(([name, ids]) =>
    ids.map((id) => [id, name] as const),
  ),
);

// Group only after filtering so favorites and search never introduce unrelated variants.
export function groupBlocks(items: LibraryItemMetadata[]) {
  const groups = new Map<string, LibraryItemMetadata[]>();
  const sources = new Set<string>();
  for (const item of items) {
    if (sources.has(item.sourcePath)) continue;
    sources.add(item.sourcePath);
    const key = familyById.get(item.id) ?? item.id;
    const group = groups.get(key);
    if (group) group.push(item);
    else groups.set(key, [item]);
  }
  return [...groups.values()];
}
export function familyName(item: LibraryItemMetadata) {
  return familyById.get(item.id) ?? item.name;
}
