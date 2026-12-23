import type { Project, Block } from "./model";
export function uniqueAnchors(blocks: Block[], taken: string[] = []) {
  const used = new Set(taken);
  return blocks.map((b) => {
    if (!b.anchor) return b;
    let anchor = b.anchor;
    for (let i = 2; used.has(anchor); i++) anchor = b.anchor + "-" + i;
    used.add(anchor);
    return anchor === b.anchor ? b : { ...b, anchor };
  });
}
export const keyOf = (b: Block) => b.id + "-" + b.uid;
export const personal = (p: Project) =>
  [
    p.name,
    p.email,
    p.phone,
    p.website,
    p.address,
    p.logo,
    p.description,
    ...Object.entries(p.integration)
      .filter(([k]) => k !== "provider")
      .map(([, v]) => v),
  ].filter((x) => x.trim().length >= 3);
export function track(p: Project, patch: Partial<Project>) {
  const next = { ...p, ...patch };
  const content = JSON.stringify([
    [
      ...next.blocks,
      ...(next.otherPages ?? []).flatMap((page) => page.blocks),
    ].map((b) => [b.props, b.code, b.elements]),
    next.overrides,
  ]);
  next.previous = [...new Set([...(p.previous || []), ...personal(p)])].filter(
    (x) =>
      !personal(next).includes(x) &&
      (content.includes(x) || content.includes(JSON.stringify(x).slice(1, -1))),
  );
  return next;
}
export function priorData(p: Project) {
  const content = JSON.stringify([
    p.blocks.filter((x) => !x.hidden).map((b) => [b.props, b.code, b.elements]),
    p.overrides,
  ]);
  return [
    ...new Set([
      ...(p.previous || []),
      ...p.blocks.flatMap((b) => b.origins || []),
    ]),
  ].filter(
    (x) =>
      !personal(p).includes(x) &&
      (content.includes(x) || content.includes(JSON.stringify(x).slice(1, -1))),
  );
}
export function assertClean(p: Project) {
  if (priorData(p).length)
    throw Error(
      "Previous client details detected. Review and remove them under Project health.",
    );
}
export function snapshot(p: Project, history: Project[]) {
  return [
    { ...p, updated: Date.now() },
    ...history.filter((h) => h.uid === p.uid).slice(0, 49),
    ...history.filter((h) => h.uid !== p.uid),
  ];
}
