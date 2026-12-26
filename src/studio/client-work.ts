import { brandSettings, library, type Project } from "./model";
import { sitePages, openPage } from "./pages";
import { example } from "./generate";
import { snapshot, track } from "./identity";
import type { Workspace } from "./model";

export function localizePage(p: Project, language: string, title: string) {
  const code = language.trim().toLowerCase();
  if (
    !/^[a-z]{2}(-[a-z]{2})?$/.test(code) ||
    !title.trim() ||
    title.trim().length > 60
  )
    throw Error("Enter a language code like hi or fr and a title.");
  const list = sitePages(p);
  const slug = [code, p.activePage?.slug].filter(Boolean).join("-");
  if (slug.length > 80 || list.some((x) => x.slug === slug))
    throw Error("Choose a unique, shorter language route.");
  const blocks = p.blocks.map((b) => ({ ...b, uid: crypto.randomUUID() }));
  return openPage(
    [...list, { slug, title: title.trim(), language: code, blocks }],
    slug,
  );
}
export function stageProject(p: Project): Project {
  return {
    ...p,
    uid: crypto.randomUUID(),
    branch: { origin: p.uid, base: p.updated },
    stage: "Staging",
    review: undefined,
    feedback: [],
    checks: [],
    exports: [],
    updated: Date.now(),
  };
}
export function branchStatus(w: Workspace, draft: Project) {
  if (!draft.branch) return null;
  const origin = w.projects.find((x) => x.uid === draft.branch?.origin);
  const stale = !origin || origin.updated !== draft.branch.base;
  const changedBlocks = origin
    ? Math.abs(draft.blocks.length - origin.blocks.length) +
      draft.blocks.filter((b, i) => {
        const prev = origin.blocks[i];
        return !prev || prev.id !== b.id || JSON.stringify(prev.props) !== JSON.stringify(b.props);
      }).length
    : draft.blocks.length;
  return {
    origin,
    stale,
    changedBlocks,
    pageCount: sitePages(draft).length,
  };
}
export function discardStage(w: Workspace, draft: Project): Workspace {
  if (!draft.branch) return w;
  const remaining = w.projects.filter((x) => x.uid !== draft.uid);
  if (!remaining.length) return w;
  const fallback =
    remaining.find((x) => x.uid === draft.branch?.origin)?.uid ?? remaining[0].uid;
  return {
    ...w,
    active: w.active === draft.uid ? fallback : w.active,
    projects: remaining,
  };
}
export function promote(w: Workspace, draft: Project): Workspace {
  const origin = w.projects.find((x) => x.uid === draft.branch?.origin);
  if (!origin || origin.updated !== draft.branch?.base)
    throw Error(
      "The original has changed or is missing. Keep this draft and reconcile the changes manually.",
    );
  const next = track(origin, {
    ...brandSettings(draft),
    blocks: draft.blocks,
    otherPages: draft.otherPages,
    activePage: draft.activePage,
    breakpoint: draft.breakpoint,
    overrides: draft.overrides,
    updated: Date.now(),
    checks: [],
  });
  return {
    ...w,
    history: snapshot(origin, w.history),
    active: next.uid,
    projects: w.projects.map((x) => (x.uid === next.uid ? next : x)),
  };
}
export function editableCopy(p: Project) {
  return p.blocks.flatMap((b) => {
    if (b.hidden || b.locked || b.code || b.design) return [];
    const fields = example(b, p).fields;
    return Object.entries(fields)
      .filter(([key]) =>
        /^(?:title|description|heading|subheading|subtitle|label|text|ctaLabel|buttonLabel|primaryLabel|secondaryLabel|badge|eyebrow|kicker|detail|intro|greeting|quote|body|summary|caption|question|answer|headline|tagline)(?: \d+)?$/i.test(
          key,
        ),
      )
      .map(([key, value]) => ({
        uid: b.uid,
        section: library[b.id].name,
        key,
        before: b.props[key] ?? value,
      }));
  });
}
export function handoff(p: Project) {
  const data = JSON.stringify(editableCopy(p)).replaceAll("<", "\\u003c");
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page copy</title><style>body{max-width:660px;margin:auto;padding:32px 20px;font:16px/1.5 system-ui;color:#192239;background:#f6f7fa}label,textarea{display:block}label{margin:22px 0;font-weight:600}textarea{box-sizing:border-box;width:100%;font:inherit;font-weight:400;border:1px solid #ccd2dc;border-radius:10px;padding:12px;margin-top:6px}button{padding:14px;border:none;border-radius:12px;background:#4936bf;color:white;cursor:pointer}</style><h1>Review page copy</h1><p>Edit the text below. Download your changes and return the JSON file to your designer. Nothing is sent automatically.</p><div id="fields"></div><button id="save">Download changes</button><script>
 const rows=${data}
 rows.forEach(row=>{const l=document.createElement("label"),t=document.createElement("textarea");l.textContent=row.section+" · "+row.key;t.rows=3;t.value=row.before;t.maxLength=5000;t.oninput=()=>row.after=t.value;l.append(t);document.getElementById("fields").append(l)})
 document.getElementById("save").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(rows.filter(r=>typeof r.after==="string"&&r.after!==r.before))],{type:"application/json"}));a.download="copy-changes.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
 </script></html>`;
}
export function reviewCopy(p: Project, raw: string) {
  const rows: unknown = JSON.parse(raw);
  const allowed = editableCopy(p);
  if (!Array.isArray(rows) || !rows.length || rows.length > allowed.length)
    throw Error("No valid changes for this page.");
  const seen = new Set<string>();
  return rows.map((row) => {
    const original = allowed.find(
      (x) => x.uid === row?.uid && x.key === row.key && x.before === row.before,
    );
    if (
      !original ||
      typeof row.after !== "string" ||
      row.after.length > 5000 ||
      seen.has(row.uid + ":" + row.key)
    )
      throw Error("Unexpected or stale text. Request a fresh copy review.");
    seen.add(row.uid + ":" + row.key);
    return { ...original, after: row.after as string };
  });
}
export function applyCopy(p: Project, raw: string) {
  const changes = reviewCopy(p, raw);
  return p.blocks.map((b) => ({
    ...b,
    props: {
      ...b.props,
      ...Object.fromEntries(
        changes
          .filter((row) => row.uid === b.uid)
          .map((row) => [row.key, row.after]),
      ),
    },
  }));
}
