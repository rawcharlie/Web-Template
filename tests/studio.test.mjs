import { execFileSync } from "node:child_process";
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { buildSync } from "esbuild";
import ts from "typescript";
import path from "node:path";
import { createRequire } from "node:module";
const bundle = buildSync({
  stdin: {
    contents:
      'export * from "./src/studio/editions";' +
      'export * from "./src/studio/folder-sync";' +
      'export * from "./src/studio/folder-import";' +
      'export * from "./src/studio/element-handles";' +
      'export * from "./src/studio/arrange";export * from "./src/studio/families";export * from "./src/studio/persistence";export * from "./src/studio/pages";export * from "./src/studio/identity";export * from "./src/studio/patterns";export * from "./src/studio/model";export * from "./src/studio/generate"',
    resolveDir: process.cwd(),
  },
  bundle: true,
  write: false,
  platform: "node",
  packages: "external",
  format: "cjs",
});
const m = { exports: {} };
new Function("module", "require", bundle.outputFiles[0].text)(
  m,
  createRequire(import.meta.url),
);
const {
  library,
  archive,
  create,
  makeBlock,
  schema,
  initial,
  example,
  compose,
} = m.exports;
const files = Object.fromEntries(
  ["src/lib/utils.ts", ...Object.values(library).map((i) => i.sourcePath)].map(
    (p) => [p, fs.readFileSync(p, "utf8")],
  ),
);
const css = fs.readFileSync("src/app/globals.css", "utf8");
test("Saved styles restore without client data, preserve layers and clear stale design overrides", () => {
  const { brandSettings, editionProject, theme } = m.exports;
  const w = initial(),
    a = w.projects[0],
    b = editionProject("pulse", "Another studio");
  Object.assign(a, {
    notes: "Secret text",
    logo: "logo.png",
    email: "test@example.com",
    spacing: 115,
    typeScale: 110,
    buttonShape: "Pill",
    elevation: "Lifted",
  });
  const kit = {
    uid: crypto.randomUUID(),
    name: "Sea glass",
    settings: brandSettings(a),
  };
  const restored = schema.parse(
    JSON.parse(JSON.stringify({ ...w, brandKits: [kit] })),
  ).brandKits[0];
  for (const key of [
    "email",
    "logo",
    "name",
    "notes",
    "review",
    "overrides",
    "blocks",
    "integration",
  ])
    assert.equal(key in restored.settings, false);
  b.blocks[1].elements = { 0: { size: 32 } };
  const changed = { ...b, ...brandSettings(restored.settings) };
  assert.equal(changed.name, b.name);
  assert.equal(changed.heading, undefined);
  assert.equal(changed.blocks[1].elements["0"].size, 32);
  assert.equal(b.dark, true);
  assert.match(theme(changed), /--wc-space:1.15/);
  assert.match(theme(changed), /--wc-button:999px/);
  assert.match(theme(changed), /font-size:110%/);
  assert.equal(
    schema.safeParse({
      ...w,
      brandKits: [
        { ...kit, settings: { ...kit.settings, heading: "bad css" } },
      ],
    }).success,
    false,
  );
});
test("Studio editions export all four sections and use readable foregrounds", () => {
  const { editions, editionProject, inkFor } = m.exports;
  for (const d of editions) {
    const p = editionProject(d.id, "Sample name");
    assert.equal(new Set(p.blocks.map((b) => b.anchor)).size, 4);
    const output = archive(p, files, css);
    const sheet = output.find((f) =>
      f.path.endsWith("src/app/globals.css"),
    ).content;
    assert.ok(sheet.includes("--primary:" + p.primary));
    assert.ok(output.some((f) => f.content.includes(d.title)));
    for (const c of [p.primary, p.secondary]) {
      const rgb = c
        .slice(1)
        .match(/../g)
        .map((x) => parseInt(x, 16) / 255)
        .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
      const lum = rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
      assert.ok(
        (inkFor(c) === "#fff" ? 1.05 / (lum + 0.05) : (lum + 0.05) / 0.05) >=
          4.5,
      );
    }
  }
});
test("Edge scrolling continues during a hold and stops on exit or drop", (t) => {
  t.mock.timers.enable({ apis: ["setInterval"] });
  const moves = [];
  const scroller = m.exports.edgeScroller((delta) => moves.push(delta));
  scroller.move(390, 400);
  t.mock.timers.tick(96);
  assert.deepEqual(moves, [18, 18, 18, 18]);
  scroller.move(200, 400);
  t.mock.timers.tick(96);
  assert.equal(moves.length, 4);
  scroller.move(5, 400);
  t.mock.timers.tick(32);
  scroller.stop();
  t.mock.timers.tick(96);
  assert.deepEqual(moves.slice(4), [-18, -18]);
});
test("Resizing keeps responsive widths and clamps both axes", () => {
  const box = { base: 600, width: 300, height: 120 };
  const { dimensions } = m.exports;
  assert.deepEqual(dimensions(box, "width", 60, 40), { width: 60 });
  assert.deepEqual(dimensions(box, "height", 40, -500), { height: 12 });
  assert.deepEqual(dimensions(box, "both", 600, 50), {
    width: 100,
    height: 170,
  });
  assert.deepEqual(dimensions(box, "both", -600, 5000), {
    width: 5,
    height: 4000,
  });
});
test("Project breakpoints and element sizes survive restore and export", () => {
  const w = initial(),
    p = w.projects[0];
  assert.match(m.exports.theme(p), /min-width:640px/);
  p.breakpoint = 840;
  p.blocks[0].elements = { 0: { width: 73, height: 93 } };
  const saved = schema.parse(JSON.parse(JSON.stringify(w))).projects[0];
  const output = archive(saved, files, css);
  const sheet = output.find((f) =>
    f.path.endsWith("src/app/globals.css"),
  ).content;
  assert.match(sheet, /width < 840px/);
  assert.match(sheet, /min-width:840px/);
  assert.match(compose(saved, files)["src/app/page.tsx"], /"height":93/);
  p.breakpoint = 0;
  assert.equal(schema.safeParse(w).success, false);
});
test("Canvas insertion respects hidden layers, missing targets and locks", () => {
  const { nearestEdge, reorder, slot } = m.exports;
  const blocks = ["a", "b", "c"].map((uid) => ({ uid, hidden: uid === "b" }));
  const edge = nearestEdge(
    [
      { uid: "a", top: 0, bottom: 60 },
      { uid: "c", top: 60, bottom: 250 },
    ],
    243,
  );
  assert.equal(slot(blocks, edge), 3);
  assert.deepEqual(
    reorder(blocks, "a", edge).map((b) => b.uid),
    ["b", "c", "a"],
  );
  assert.equal(reorder(blocks, "a", { uid: "gone", after: true }), blocks);
  blocks[1].locked = true;
  assert.equal(reorder(blocks, "b", edge), blocks);
  assert.equal(reorder(blocks, "a", edge), blocks);
});
test("Inline edits preserve visual overrides and survive backup and project export", () => {
  const { updateText, reorder } = m.exports;
  const w = initial(),
    p = w.projects[0];
  const [first, second] = p.blocks;
  first.elements = { 0.1: { size: 25 } };
  const blocks = updateText(p.blocks, first.uid, "0.1", "Canvas QA title");
  assert.deepEqual(blocks[0].elements["0.1"], {
    size: 25,
    text: "Canvas QA title",
  });
  assert.equal(updateText(blocks, first.uid, "bad", "invalid"), blocks);
  p.blocks = reorder(blocks, second.uid, { uid: first.uid, after: false });
  const saved = schema.parse(JSON.parse(JSON.stringify(w))).projects[0];
  const output = compose(saved, files);
  assert.match(JSON.stringify(output), /Canvas QA title/);
  const page = output["src/app/page.tsx"];
  assert.ok(page.indexOf(second.uid) < page.indexOf(first.uid));
  saved.blocks[1].locked = true;
  assert.equal(
    updateText(saved.blocks, first.uid, "0.1", "locked"),
    saved.blocks,
  );
});
test("Studio displays each source once and keeps every distinct variant accessible", () => {
  const { groupBlocks, pages } = m.exports;
  const items = Object.values(library);
  const groups = groupBlocks([...items, ...items]);
  assert.deepEqual(
    groups
      .flat()
      .map((i) => i.id)
      .sort(),
    Object.keys(library).sort(),
  );
  assert.equal(new Set(pages.map((p) => p.name)).size, pages.length);
  const restaurant = library["restaurant-whatsapp"];
  assert.deepEqual(groupBlocks([restaurant, library["restaurant-cafe"]]), [
    [restaurant, library["restaurant-cafe"]],
  ]);
  assert.deepEqual(groupBlocks([restaurant]), [[restaurant]]);
  assert.deepEqual(
    groupBlocks([library["split-hero"], library["centered-hero"]]).map(
      (g) => g.length,
    ),
    [2],
  );
});
test("Atomic saves distinguish first use, legacy workspaces and stale tabs", () => {
  const { commitWorkspace, Conflict } = m.exports;
  const legacy = initial();
  const first = { ...legacy, revision: crypto.randomUUID() };
  const next = { ...first, revision: crypto.randomUUID() };
  assert.equal(commitWorkspace(undefined, null, first), first);
  assert.equal(commitWorkspace(legacy, undefined, first), first);
  assert.equal(commitWorkspace(first, first.revision, next), next);
  assert.throws(() => commitWorkspace(legacy, null, first), Conflict);
  assert.throws(() => commitWorkspace(next, first.revision, first), Conflict);
  assert.throws(
    () => commitWorkspace(undefined, first.revision, next),
    Conflict,
  );
});
test("Late review responses preserve edits, selection and resolved feedback", () => {
  const { mergeReview } = m.exports;
  const w = initial();
  const original = w.projects[0];
  const other = { ...original, uid: crypto.randomUUID() };
  const edited = {
    ...original,
    name: "New name",
    feedback: [{ uid: "a", done: true }],
  };
  const latest = { ...w, active: other.uid, projects: [edited, other] };
  const result = mergeReview(latest, original, {
    feedback: [{ uid: "a", done: false }, { uid: "b" }, { uid: "b" }],
  });
  assert.equal(result.active, other.uid);
  assert.equal(result.projects[1], other);
  assert.equal(result.projects[0].name, edited.name);
  assert.deepEqual(result.projects[0].feedback, [
    ...edited.feedback,
    { uid: "b" },
  ]);
  assert.throws(() =>
    mergeReview({ ...latest, projects: [other] }, original, {}),
  );
  assert.throws(() =>
    mergeReview(latest, { ...original, review: { key: "old" } }, {}),
  );
});
test("Workspace backups and brand overrides stay separate", () => {
  const w = initial(),
    p = w.projects[0],
    b = p.blocks[1];
  assert.deepEqual(schema.parse(JSON.parse(JSON.stringify(w))), w);
  p.name = 'North "Co" & Sons';
  assert.match(example(b, p).code, /Sons/);
  b.props.title = "Custom";
  assert.match(example(b, p).code, /Custom/);
  assert.throws(() => schema.parse({ ...w, projects: [] }));
  assert.throws(() =>
    compose(
      { ...p, blocks: [{ ...b, code: 'import x from "@/missing"' }] },
      files,
    ),
  );
});
test("Component exports include nested dependencies once and omit hidden blocks and private notes", () => {
  const p = create("Dental", "Dental clinic", "blank");
  p.notes = "internalonly";
  p.blocks = [
    makeBlock("split-hero"),
    makeBlock("split-hero"),
    { ...makeBlock("contact-section"), hidden: true },
  ];
  const parts = archive(p, files, css, true);
  assert.equal(parts.filter((f) => f.path.endsWith("badge.tsx")).length, 1);
  assert(parts.some((f) => f.path.endsWith("utils.ts")));
  assert(!JSON.stringify(parts).includes("internalonly"));
  assert(!parts.some((f) => f.path.endsWith("contact-section.tsx")));
});
test("Exported app with every registered item type-checks independently", () => {
  const p = create("All"),
    root = path.resolve("node_modules/.webcraft-check-" + crypto.randomUUID());
  p.blocks = Object.keys(library).map(makeBlock);
  p.blocks.find(b=>b.id==="centered-hero").backdrop = {id:"aurora-background",props:{speed:"1.5"}};
  for (const d of m.exports.editions)
    p.blocks.push(...m.exports.editionProject(d.id, "Test").blocks);
  for (const d of m.exports.pages) p.blocks.push(m.exports.designBlock(d));
  p.otherPages = m.exports.templates.map((d) => ({
    slug: "sample-" + d.index,
    title: d.kind,
    blocks: m.exports.templateBlocks(d),
  }));
  p.blocks[1].elements = { 0.1: { text: "Example", size: 28 } };
  for (const label of Object.keys(m.exports.patterns))
    p.blocks.push(
      m.exports.pattern(makeBlock("card"), label, ["one", "two", "three"]),
    );
  try {
    for (const file of archive(p, files, css)) {
      const target = path.join(
        root,
        file.path.slice(file.path.indexOf("/") + 1),
      );
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, file.content);
    }
    const config = ts.readConfigFile(
      path.join(root, "tsconfig.json"),
      ts.sys.readFile,
    );
    const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, root);
    const program = ts.createProgram(parsed.fileNames, {
      ...parsed.options,
      incremental: false,
    });
    const errors = ts.getPreEmitDiagnostics(program);
    assert(parsed.fileNames.length > 100);
    assert.equal(
      errors.length,
      0,
      ts.formatDiagnostics(errors, {
        getCurrentDirectory: () => root,
        getCanonicalFileName: (s) => s,
        getNewLine: () => "\n",
      }),
    );
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
test("The customized install manifest preserves brand tokens, TSX and nested files", () => {
  const p = create("Studio");
  const b = makeBlock("split-hero");
  b.props.title = "Launch day";
  const item = m.exports.registryItem(
    b.id,
    files,
    css,
    example(b, p).code,
    m.exports.theme(p),
  );
  assert.equal(item.cssVars.light.primary, p.primary);
  assert.equal(item.files.length, 4);
  const scoped = m.exports.registryItem(
    b.id,
    files,
    css,
    example(b, p).code,
    m.exports.theme(p),
    "client-instance",
  );
  assert(
    scoped.files.every((f) =>
      f.target.startsWith("@components/webcraft/client-instance/"),
    ),
  );
  assert(
    scoped.files.some((f) =>
      f.content.includes("@/components/webcraft/client-instance/"),
    ),
  );
  assert(item.files.some((f) => f.content.includes("Launch day")));
  assert(item.dependencies.includes("lucide-react"));
});
test("Contact exports fail closed and deliver to the selected provider using server configuration", async () => {
  const p = create("Studio");
  p.integration.provider = "supabase";
  const parts = archive(p, files, css);
  assert(parts.some((f) => f.path.endsWith("inquiries.sql")));
  const source = parts.find((f) => f.path.endsWith("/route.ts")).content;
  const out = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  });
  const api = {},
    env = {},
    calls = [];
  let ok = true;
  new Function("exports", "process", "require", "fetch", out.outputText)(
    api,
    { env },
    () => ({ NextResponse: Response }),
    async (url, options) => {
      calls.push({ url, ...options });
      return { ok };
    },
  );
  const payload = {
    name: "Lee",
    email: "sample@example.com",
    message: "A sample request",
  };
  const send = async (body = payload) =>
    (await api.POST({ json: async () => body })).status;
  assert.equal(await send(null), 400);
  assert.equal(await send(), 503);
  assert.equal(calls.length, 0);
  env.CONTACT_WEBHOOK_URL = "https://example.com/hook";
  assert.equal(await send(), 200);
  assert.deepEqual(JSON.parse(calls[0].body), payload);
  env.CONTACT_PROVIDER = "resend";
  assert.equal(await send(), 503);
  Object.assign(env, {
    RESEND_API_KEY: "mock",
    CONTACT_FROM_EMAIL: "a@example.com",
    CONTACT_TO_EMAIL: "b@example.com",
  });
  assert.equal(await send(), 200);
  assert.equal(JSON.parse(calls[1].body).reply_to, payload.email);
  Object.assign(env, {
    CONTACT_PROVIDER: "supabase",
    SUPABASE_URL: "https://example.com",
    SUPABASE_SECRET_KEY: "dummy",
  });
  ok = false;
  assert.equal(await send(), 502);
  assert.equal(calls[2].url, "https://example.com/rest/v1/inquiries");
  assert.equal(calls[2].headers.apikey, "dummy");
});
test("Starter lockfile matches production and development dependency declarations", () => {
  const parts = archive(create("Brand"), files, css);
  const read = (name) =>
    JSON.parse(parts.find((f) => f.path.endsWith("/" + name)).content);
  const locked = read("package-lock.json").packages[""];
  const declarations = read("package.json");
  for (const key of ["name", "dependencies", "devDependencies"])
    assert.deepEqual(locked[key], declarations[key]);
});
test("Separate bundles have disjoint paths and stable filenames after reordering", () => {
  const p = create("Studio");
  const parts = (b) =>
    archive({ ...p, blocks: [b] }, files, css, true).map((x) => x.path);
  assert(!parts(p.blocks[1]).some((x) => parts(p.blocks[2]).includes(x)));
  const first = Object.keys(compose(p, files));
  assert.deepEqual(
    first.sort(),
    Object.keys(
      compose({ ...p, blocks: [...p.blocks].reverse() }, files),
    ).sort(),
  );
});
test("Duplicate anchors are normalized and scoped imports include subpaths", () => {
  const p = create("Studio");
  p.blocks.push(makeBlock("services-grid"));
  assert.match(compose(p, files)["src/app/page.tsx"], /services-2/);
  const b = p.blocks[1];
  b.code =
    'import {Widget} from "@sample/widget/sub"; export default function Comp(){return <Widget/>}; const lazy=()=>import("more/client"); // from "false"';
  const parts = archive(p, files, css);
  const deps = JSON.parse(
    parts.find((f) => f.path.endsWith("/package.json")).content,
  ).dependencies;
  assert.equal(deps["@sample/widget"], "latest");
  assert.equal(deps.more, "latest");
  assert(!deps.false);
  assert(!parts.some((f) => f.path.endsWith("package-lock.json")));
  assert.deepEqual(
    m.exports.registryItem(b.id, files, css, b.code).dependencies,
    ["@sample/widget", "more", "tw-animate-css"],
  );
  assert.deepEqual(
    Object.keys(
      m.exports.gather({ "src/lib/item.ts": "export const n=1" }, [
        'import {n} from "../lib/item"',
      ]),
    ),
    ["src/lib/item.ts"],
  );
});
test("Edited linked code follows a rename, stale literal data blocks delivery", () => {
  const p = create("Client A");
  const b = p.blocks[1];
  b.code = example(b, p, true).code;
  assert(
    !JSON.stringify(
      archive(m.exports.track(p, { name: "Client B" }), files, css),
    ).includes("Client A"),
  );
  b.code = example(b, p).code;
  assert.throws(
    () => archive(m.exports.track(p, { name: "Client B" }), files, css),
    /Previous client/,
  );
});
test("Every industry kit can export with a unique set of layers", () => {
  for (const industry of Object.keys(m.exports.kits)) {
    const p = create("Test", industry);
    const a = archive(p, files, css);
    assert.equal(new Set(a.map((x) => x.path)).size, a.length);
  }
});
test("Connector previews, applies on a feature branch and blocks conflicting files", () => {
  const root = fs.mkdtempSync(
      path.resolve("node_modules/.webcraft-connector-"),
    ),
    repo = path.join(root, "client");
  const git = (...args) =>
    execFileSync("git", args, {
      cwd: repo,
      encoding: "utf8",
      stdio: "pipe",
    }).trim();
  try {
    fs.mkdirSync(repo);
    git("init", "-b", "main");
    fs.writeFileSync(
      path.join(repo, "package.json"),
      JSON.stringify({
        name: "fixture",
        dependencies: { next: "16", tailwindcss: "4" },
      }),
    );
    fs.writeFileSync(
      path.join(repo, "tsconfig.json"),
      JSON.stringify({ compilerOptions: { paths: { "~/*": ["./src/*"] } } }),
    );
    git("add", ".");
    git(
      "-c",
      "user.name=Test",
      "-c",
      "user.email=test@localhost",
      "commit",
      "-m",
      "fixture",
    );
    const p = create("Example");
    const entries = archive(p, files, css, true);
    for (const f of entries) {
      const file = path.join(root, f.path);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, f.content);
    }
    const dir = path.join(root, entries[0].path.split("/")[0]);
    const run = (...args) =>
      execFileSync(
        process.execPath,
        ["scripts/connect.mjs", "--target", repo, "--bundle", dir, ...args],
        { encoding: "utf8", stdio: "pipe" },
      );
    assert.match(run(), /Dry run/);
    assert.equal(git("status", "--porcelain"), "");
    run("--apply", "--branch", "feature/test");
    assert.equal(git("branch", "--show-current"), "feature/test");
    const target = path.join(
      repo,
      "src/webcraft/" + p.uid + "-page/blocks/assembled-page.tsx",
    );
    assert.match(fs.readFileSync(target, "utf8"), /~\/webcraft/);
    fs.writeFileSync(target, "client edits");
    assert.throws(() => run(), /overwrite client code/);
    assert.equal(fs.readFileSync(target, "utf8"), "client edits");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

function syncFolder(entries) {
  const disk = new Map(
    entries.map((f) => [f.path.slice(f.path.indexOf("/") + 1), f.content]),
  );
  const directory = (prefix) => ({
    getDirectoryHandle: async (name) => directory(prefix + name + "/"),
    removeEntry: async (name) => disk.delete(prefix + name),
    getFileHandle: async (name, options) => {
      const path = prefix + name;
      if (!disk.has(path)) {
        if (!options?.create) throw new DOMException(path, "NotFoundError");
        disk.set(path, "");
      }
      return {
        getFile: async () => new Blob([disk.get(path)]),
        createWritable: async () => {
          let content = "";
          return {
            write: async (text) => {
              content = text;
            },
            close: async () => disk.set(path, content),
            abort: async () => {},
          };
        },
      };
    },
  });
  return { disk, root: directory("") };
}
test("Folder sync adds Project Deck, keeps local changes, removes from page and restores", async () => {
  const { stampExport, planSync, applyChanges, reverse } = m.exports;
  const p = create("Portfolio");
  p.blocks = ["pill-navbar", "centered-hero"].map(makeBlock);
  const entries = await stampExport(archive(p, files, css));
  const { root, disk } = syncFolder(entries);
  const plan = () => planSync(root, p.uid, archive(p, files, css));
  assert.equal((await plan()).changes.length, 0);
  await assert.rejects(
    planSync(root, crypto.randomUUID(), entries),
    /different project/,
  );
  const hero = [...disk.keys()].find((k) =>
    k.startsWith("src/blocks/centered-hero"),
  );
  disk.set(hero, disk.get(hero) + "\n// local");
  const original = new Map(disk);
  p.blocks.push({ ...makeBlock("project-deck"), anchor: "work" });
  const added = await plan();
  assert.deepEqual(added.preserved, [hero]);
  assert.ok(!added.changes.some((c) => c.conflict));
  await applyChanges(root, added.changes);
  assert.match(disk.get("src/app/page.tsx"), /project-deck/);
  assert.equal((await plan()).changes.length, 0);
  p.blocks[2].anchor = "";
  assert.doesNotMatch(
    (await plan()).changes.find((c) => c.path === "src/app/page.tsx").after,
    /id=\{"work"\}/,
  );
  p.blocks.pop();
  const remove = await plan();
  await applyChanges(root, remove.changes);
  assert.doesNotMatch(disk.get("src/app/page.tsx"), /project-deck/);
  await applyChanges(root, reverse(remove.changes));
  await applyChanges(root, reverse(added.changes));
  assert.deepEqual(disk, original);
});
test("Legacy folder sync preserves local #work, detects conflicts and rejects stale previews", async () => {
  const { planSync, applyChanges } = m.exports;
  const p = create("Portfolio");
  p.blocks = ["pill-navbar", "centered-hero", "project-deck"].map(makeBlock);
  const { disk, root } = syncFolder(archive(p, files, css));
  const page = "src/app/page.tsx";
  disk.set(
    page,
    disk
      .get(page)
      .replace(
        '{"' + p.blocks[2].uid + '"} id={undefined}',
        '{"' + p.blocks[2].uid + '"} id="work"',
      ),
  );
  const plan = () => planSync(root, p.uid, archive(p, files, css));
  const first = await plan();
  assert.deepEqual(
    first.changes.map((c) => c.path),
    ["webcraft.manifest.json"],
  );
  await applyChanges(root, first.changes);
  disk.set(page, disk.get(page) + "\n// custom");
  p.blocks.push(makeBlock("work-showcase"));
  const edit = await plan();
  assert.ok(edit.changes.find((c) => c.path === page).conflict);
  disk.set(page, "newer local edit");
  const snapshot = new Map(disk);
  await assert.rejects(applyChanges(root, edit.changes), /changed on disk/);
  assert.deepEqual(disk, snapshot);
});
test("Folder sync rolls back on write failure and rejects traversal", async () => {
  const { root, disk } = syncFolder([]);
  const changes = ["src/a.ts", "src/b.ts"].map((path) => ({
    path,
    before: null,
    after: "new",
  }));
  const orig = root.getDirectoryHandle;
  root.getDirectoryHandle = async (name) => {
    const dir = await orig(name);
    const get = dir.getFileHandle;
    dir.getFileHandle = async (key, opts) => {
      if (key === "b.ts" && opts?.create) throw Error("disk full");
      return get(key, opts);
    };
    return dir;
  };
  await assert.rejects(m.exports.applyChanges(root, changes), /disk full/);
  assert.equal(disk.size, 0);
  await assert.rejects(
    m.exports.readLocal(root, "src/../private.ts"),
    /Invalid path/,
  );
});

test("Animated backgrounds export standalone or behind an existing section", () => {
  const backgrounds = Object.values(library).filter(i => i.category === "backgrounds");
  assert.equal(backgrounds.length, 15);
  const props = { speed:"1.75", intensity:"68", pointer:"off", color:"#7342eb", accent:"#ac3838", base:"#1f2d38" };
  const hero = makeBlock("centered-hero");
  const project = create("Backgrounds", "Creative studio", "blank");
  for (const {id,sourcePath} of backgrounds) {
    const block = {...makeBlock(id),props};
    const standalone = example(block).code;
    assert.ok(standalone.includes("speed={1.75}"),id);
    const layered = {...hero,backdrop:{id,props}};
    const output = compose({...project,blocks:[layered]},files);
    const page = output["src/app/page.tsx"];
    assert.match(page, /<Block0\/><Backdrop0 fill/);
    assert.match(page, /wc-block wc-all wc-None wc-backdrop/);
    assert.match(page, /intensity=\{68\}/);
    assert.match(page, /#7342eb/);
    assert.ok(output[sourcePath] && output["src/components/backgrounds/aurora-background.tsx"],id);
    const saved = archive({...project,blocks:[layered,block]},files,css);
    assert.ok(saved.some(f=>f.content===standalone),id);
  }
});

test("All 15 text effects export editable text, colors, timing and shared rendering code", () => {
  const effects = Object.values(library).filter(item => item.category === "text");
  assert.equal(effects.length, 15);
  for (const { id, sourcePath } of effects) {
    const props = { text: 'Build "better" | नमस्ते', fontSize: "64", duration: "2.5", color: "#ed1741" };
    const block = { ...makeBlock(id), props };
    const { code } = example(block);
    assert.ok(code.includes(JSON.stringify(props.text)), id);
    assert.ok(code.includes("fontSize={64}") && code.includes("#ed1741"), id);
    if (id !== "scroll-reveal") assert.ok(code.includes("duration={2.5}"), id);
    const bundle = archive({ ...create("Lettering", "Creative studio", "blank"), blocks: [block] }, files, css);
    assert.ok(bundle.some(f => f.content === code), id);
    for (const path of [sourcePath, "src/components/text/split-text.tsx"]) {
      assert.ok(bundle.some(f => f.path.endsWith(path)), path);
    }
  }
});

test("Playground settings survive Studio and ZIP generation", () => {
  for (const [id, props, expected] of [
    ["animated-counter", {value:"3820", duration:"2.5", color:"#ed1741", fontSize:"61", prefix:"$"}, ["value={3820}", "duration={2.5}", "#ed1741", '"fontSize":61']],
    ["fade-in", {Text:"New work", direction:"left", distance:"88"}, ["New work", 'direction={"left"}', "distance={88}"]],
    ["stagger-list", {"Text 2":"Studio", staggerDelay:"0.8"}, ["Studio","staggerDelay={0.8}"]],
    ["progress", {value:"42",variant:"success"}, ["value={42}",'variant={"success"}']],
    ["button", {Text:"Subscribe", size:"xl"}, ["Subscribe",'size={"xl"}']],
    ["badge", {Text:"Early access",variant:"warning"}, ["Early access",'variant={"warning"}']],
  ]) {
    const block={...makeBlock(id), props};
    const project={...create("Example","Creative studio","blank"), blocks:[block]};
    const code = example(block).code;
    for(const token of expected) assert.ok(code.includes(token), code);
    assert.ok(archive(project,files,css).some(f=>f.content===code),id);
  }
  const unsafe = example({...makeBlock("progress"),props:{value:"0} invalid={1"}}).code;
  assert.ok(unsafe.includes("value={68}"));
});

test("Manual pages start empty and export without preset content", () => {
  const { blankPage, sitePages, openPage } = m.exports;
  const page = blankPage("  My Work  ");
  assert.deepEqual(page, { title: "My Work", slug: "my-work", blocks: [] });
  const project = { ...create("Studio", "Creative studio", "blank"), otherPages: [page] };
  const active = { ...project, ...openPage(sitePages(project), page.slug) };
  assert.deepEqual(active.blocks, []);
  const route = archive(active, files, css).find(f => f.path.endsWith("/src/app/my-work/page.tsx"));
  assert.ok(route);
  assert.doesNotMatch(route.content, /@\/blocks\//);
});

test("Legacy page templates export independently, as selected pages, and as a linked site", async () => {
  const {
    templates,
    templateBlocks,
    sitePages,
    openPage,
    selectedSite,
    stampExport,
    planSync,
    applyChanges,
    reverse,
  } = m.exports;
  assert.equal(templates.length, 18);
  assert.equal(new Set(templates.map((t) => t.kind)).size, 6);
  const p = create("My studio");
  p.blocks = [makeBlock("pill-navbar"), makeBlock("centered-hero")];
  const { disk, root } = syncFolder(await stampExport(archive(p, files, css)));
  for (const d of templates) {
    const output = archive({ ...p, blocks: templateBlocks(d) }, {}, css);
    assert.ok(output.some((f) => f.content.includes(d.title)));
    assert.ok(output.some((f) => f.content.includes(d.section)));
    assert.ok(output.some((f) => f.content.includes(d.action)));
  }
  p.otherPages = ["About", "Skills", "Contact"].map((title) => ({
    title,
    slug: title.toLowerCase(),
    blocks: templateBlocks(templates.find((t) => t.kind === title)),
  }));
  const active = { ...p, ...openPage(sitePages(p), "skills") };
  active.blocks[0].props.Headline = "Code < design";
  const w = initial();
  w.projects = [active];
  w.active = active.uid;
  assert.deepEqual(sitePages(schema.parse(w).projects[0]), sitePages(active));
  const output = archive(active, files, css);
  const read = (s) => output.find((f) => f.path.endsWith("/" + s))?.content;
  assert.ok(read("src/app/skills/page.tsx").includes('href":"/about'));
  assert.ok(output.some((f) => f.content.includes("Code < design")));
  assert.equal(
    output.filter((f) => f.path.endsWith("/src/config/site.ts")).length,
    1,
  );
  const selected = archive(selectedSite(active, ["", "skills"]), files, css);
  assert.ok(selected.some((f) => f.path.endsWith("/skills/page.tsx")));
  assert.ok(!selected.some((f) => f.path.endsWith("/about/page.tsx")));
  const solo = archive(selectedSite(active, ["skills"]), files, css);
  assert.ok(solo.some((f) => f.path.endsWith("/src/app/page.tsx")));
  assert.ok(!solo.some((f) => f.path.includes("/pill-navbar")));
  const plan = await planSync(root, p.uid, output);
  assert.ok(!plan.changes.some((c) => c.conflict));
  await applyChanges(root, plan.changes);
  assert.ok(disk.has("src/app/skills/page.tsx"));
  const removal = await planSync(root, p.uid, selected);
  assert.ok(
    removal.changes.some(
      (c) =>
        c.path === "src/app/about/page.tsx" && c.conflict && c.after === null,
    ),
  );
  await applyChanges(root, removal.changes);
  assert.ok(!disk.has("src/app/about/page.tsx"));
  await applyChanges(root, reverse(removal.changes));
  assert.ok(disk.has("src/app/about/page.tsx"));
});

test("Canvas links set brand, menu, action and hero destinations in page exports", () => {
  const { linkField, templates, templateBlocks, safeLink } = m.exports;
  const p = create("Studio");
  const about = {
    slug: "about",
    title: "About",
    blocks: templateBlocks(templates[0]),
  };
  p.otherPages = [about];
  for (const id of ["pill-navbar", "minimal-navbar"]) {
    const nav = makeBlock(id);
    p.blocks = [nav];
    assert.equal(
      linkField(p, nav, { href: "/", first: true, label: p.name }),
      "brandHref",
    );
    nav.props.brandHref = "/about";
    nav.props.ctaHref = "/about";
    const src = example(nav, p, true).code;
    assert.ok(src.includes('brandHref={"/about"}'));
    assert.ok(src.includes('ctaHref={"/about"}'));
    const output = archive(p, files, css);
    assert.ok(output.some((x) => x.content.includes('brandHref={"/about"}')));
  }
  const hero = makeBlock("centered-hero");
  const key = linkField(p, hero, {
    href: "#contact",
    label: "Get in touch",
    first: true,
  });
  assert.equal(key, "href");
  hero.props[key] = "/about";
  assert.ok(example(hero, p, true).code.includes('href:"/about"'));
  const action = about.blocks[2];
  action.props.actionHref = "/";
  assert.ok(example(action, p, true).code.includes('href={"/"}'));
  for (const url of [
    "javascript:alert(1)",
    "//example.org",
    "data:text/plain,hi",
  ])
    assert.equal(safeLink(url), false);
});

test("Connecting pages preserves hardcoded navigation slots and shared destinations", () => {
  const p = create("Studio");
  const nav = makeBlock("pill-navbar");
  p.blocks = [nav];
  p.otherPages = [
    { slug: "services", title: "Services", blocks: [makeBlock("card")] },
  ];
  nav.props.href = "/services";
  nav.props["href 2"] = "/services";
  nav.props.ctaHref = "/services";
  const code = example(nav, p, true).code;
  const items = JSON.parse(code.match(/links=\{(\[.*?\])\}/)[1]);
  assert.deepEqual(
    items.map((x) => x.label),
    ["Home", "Services", "Work", "About"],
  );
  assert.equal(items[2].href, "#work");
  assert.equal(items[0].href, items[1].href);
  assert.ok(code.includes('ctaHref={"/services"}'));
  nav.code =
    'export default function Nav(){return <nav><a href="#old"><span>Work</span></a></nav>}';
  nav.elements = { "0.0": { href: "/services", color: "#111111" } };
  const w = initial();
  w.projects = [p];
  w.active = p.uid;
  const output = compose(schema.parse(w).projects[0], files);
  assert.ok(output["src/app/page.tsx"].includes('"href":"/services"'));
  assert.ok(!output["src/app/page.tsx"].includes('aria-label="Pages"'));
  assert.ok(output["src/blocks/effects.tsx"].includes('setAttribute("href"'));
  nav.elements["0.0"].href = "javascript:bad()";
  assert.ok(!compose(p, files)["src/app/page.tsx"].includes("javascript:"));
});

test("Legacy section links follow new pages unless the section exists", () => {
  const p = create("Portfolio");
  const nav = makeBlock("pill-navbar");
  p.blocks = [nav];
  nav.props = { label: "About", href: "#about", brandHref: "#home" };
  p.otherPages = [
    { slug: "about", title: "About", blocks: [makeBlock("card")] },
  ];
  const code = example(nav, p, true).code;
  assert.ok(code.includes('"label":"About","href":"/about"'));
  assert.ok(code.includes('brandHref={"/"}'));
  p.blocks.push({ ...makeBlock("card"), anchor: "about" });
  assert.ok(
    example(nav, p, true).code.includes('"label":"About","href":"#about"'),
  );
});

test("Folder imports local text and business settings without touching disk or private Studio data", async () => {
  const { stampExport, incomingChanges } = m.exports;
  const p = create("Portfolio");
  p.notes = "Studio only";
  p.blocks = ["pill-navbar", "centered-hero"].map(makeBlock);
  const { root, disk } = syncFolder(await stampExport(archive(p, files, css)));
  const nav = [...disk.keys()].find((k) =>
    k.startsWith("src/blocks/pill-navbar"),
  );
  disk.set(nav, disk.get(nav).replace('"Services"', '"Consulting"'));
  const config = "src/config/site.ts";
  disk.set(
    config,
    disk.get(config).replace('"email": ""', '"email": "hello@example.com"'),
  );
  const before = new Map(disk);
  const result = await incomingChanges(root, p, files, css);
  assert.equal(result.automatic, true);
  assert.equal(result.patch.email, "hello@example.com");
  assert.ok(Object.values(result.patch.blocks[0].props).includes("Consulting"));
  assert.equal(result.patch.blocks[0].code, undefined);
  assert.equal(result.patch.notes, undefined);
  assert.deepEqual(disk, before);
  const next = { ...p, ...result.patch };
  assert.equal((await incomingChanges(root, next, files, css)).edits.length, 0);
  p.email = "other@example.com";
  const conflict = await incomingChanges(root, p, files, css);
  assert.equal(conflict.automatic, false);
  assert.ok(conflict.edits.find((e) => e.path === config).conflict);
});
test("Folder imports require review for code, new routes and local layout changes", async () => {
  const { stampExport, incomingChanges, templates, templateBlocks } = m.exports;
  const p = create("Portfolio");
  p.blocks = ["pill-navbar", "centered-hero"].map(makeBlock);
  const site = {
    ...p,
    otherPages: [
      { slug: "about", title: "About", blocks: templateBlocks(templates[0]) },
    ],
  };
  const { root, disk } = syncFolder(
    await stampExport(archive(site, files, css)),
  );
  const hero = [...disk.keys()].find((k) =>
    k.startsWith("src/blocks/centered-hero"),
  );
  disk.set(hero, disk.get(hero) + "\n// handwritten change");
  const page = "src/app/page.tsx";
  disk.set(
    page,
    disk
      .get(page)
      .replace("paddingBlock:0", "paddingBlock:24")
      .replace("wc-None", "wc-Rise")
      .replace('"--mobile-space":"0px"', '"--mobile-space":"12px"'),
  );
  const result = await incomingChanges(root, p, files, css);
  assert.equal(result.automatic, false);
  assert.equal(result.patch.otherPages[0].slug, "about");
  assert.equal(result.patch.blocks[0].space, 24);
  assert.equal(result.patch.blocks[0].mobileSpace, 12);
  assert.equal(result.patch.blocks[0].motion, "Rise");
  assert.equal(result.patch.blocks[1].code, disk.get(hero));
  assert.ok(result.edits.some((e) => e.code));
});

test("Folder comparison offers the older local version without auto-reverting Studio", async () => {
  const { stampExport, incomingChanges } = m.exports;
  const p = create("Portfolio");
  p.blocks = [makeBlock("centered-hero")];
  const { root } = syncFolder(await stampExport(archive(p, files, css)));
  p.email = "new@example.com";
  assert.equal((await incomingChanges(root, p, files, css)).edits.length, 0);
  const comparison = await incomingChanges(root, p, files, css, true);
  assert.equal(comparison.automatic, false);
  assert.equal(comparison.patch.email, "");
  assert.equal(p.email, "new@example.com");
});
