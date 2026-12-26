import type { Block } from "./model";
export const entrances = ["Fade", "Rise", "Zoom", "Blur", "Slide"] as const;
export const interactions = ["Lift", "Pulse", "Tilt"] as const;
type Settings = NonNullable<Block["elements"]>[string];
export type Effect = NonNullable<Settings["animation"]>;
export const isInteractive = (name: Effect) =>
  interactions.some((k) => k === name);

function trackLabel(value?: string) {
  const tag = value?.split(" ")[0].toLowerCase() ?? "";
  if (/^h[1-6]$/.test(tag)) return "Heading";
  const names: Record<string, string> = {
    a: "Link",
    button: "Button",
    img: "Image",
    p: "Paragraph",
    span: "Text",
    label: "Label",
    section: "Section",
    article: "Article",
    li: "List item",
    div: "Container",
  };
  return Object.hasOwn(names, tag) ? names[tag] : "Element";
}
export function motionRows(block: Block) {
  return Object.entries(block.elements ?? {})
    .flatMap(([path, item]) =>
      item.animation
        ? [
            {
              path,
              name: item.animation,
              label: trackLabel(item.animationLabel),
              interaction: isInteractive(item.animation),
              duration: item.animationMs ?? 500,
              delay: item.animationDelay ?? 0,
              easing: item.easing ?? "ease-out",
            },
          ]
        : [],
    )
    .sort((a, b) => a.path.localeCompare(b.path, "en", { numeric: true }))
    .map((row, i) => ({ ...row, label: i + 1 + ". " + row.label }));
}
export function staggerEntries(block: Block, gap: number) {
  const elements = { ...block.elements };
  const rows = motionRows(block).filter((row) => !row.interaction);
  if (rows.length > 1 && gap * (rows.length - 1) > 5000)
    throw Error("Choose a shorter gap to stay within five seconds.");
  rows.forEach(({ path }, i) => {
    elements[path] = { ...elements[path], animationDelay: i * gap };
  });
  return elements;
}
export type Playback = {
  uid: string;
  time: number | "play" | "reset";
  rows: ReturnType<typeof motionRows>;
};
