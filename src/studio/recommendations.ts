import { sectionType } from "@/components/showcase/section-filters";
import {
  directionNames,
  directions,
  directionFor,
  type DirectionName,
} from "./directions";
import type { Block, Project } from "./model";

const industry: Record<string, DirectionName> = {
  Photography: "Cinematic",
  Restaurant: "Luxury",
  Hotel: "Luxury",
  SaaS: "SaaS",
  Store: "Bold",
  Gym: "Bold",
  "Law firm": "Corporate",
  Construction: "Corporate",
  "Creative studio": "Editorial",
};

export function suggestions(p: Project, selected?: Block) {
  const related = directionNames.find((name) =>
    directions[name].sections.includes(selected?.id??""),
  );
  const style =
    directionFor(selected?.variant) ??
    directionFor(p.style) ??
    related ??
    industry[p.industry] ??
    "Minimal";
  const candidates = directions[style].sections;
  const used = new Set(p.blocks.map((b) => sectionType(b.id)));
  const position = candidates.indexOf(selected?.id??"");
  const ordered = [
    ...candidates.slice(position + 1),
    ...candidates.slice(0, position + 1),
  ];
  const picks: string[] = [];
  for (const id of ordered) {
    const type = sectionType(id);
    if (used.has(type) || type === "Other") continue;
    picks.push(id);
    used.add(type);
    if (picks.length === 3) break;
  }
  return { style, picks };
}

export function designSkillPrompt(p: Project, style: DirectionName) {
  const dir = directions[style];
  const currentIds = p.blocks.filter((b) => !b.hidden).map((b) => b.id);
  const { picks } = suggestions(p);
  return [
    `# AI Design Skill · ${style} (${p.industry})`,
    `Direction brief: ${dir.brief}`,
    `Tokens: primary ${dir.settings.primary}, secondary ${dir.settings.secondary}, heading ${dir.settings.heading}, body ${dir.settings.font}, radius ${dir.settings.radius}px, mode ${dir.settings.dark ? "dark" : "light"}.`,
    `Current sections (${currentIds.length}): ${currentIds.join(", ") || "none"}.`,
    `Recommended next sections: ${picks.join(", ") || "all core sections covered"}.`,
    `Guidelines: Preserve semantic CSS tokens, responsive container queries (@container), accessible landmarks, and prefers-reduced-motion support.`,
  ].join("\n");
}
