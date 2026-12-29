import {
  fingerprint,
  projectFiles,
  readLocal,
  verifyFolder,
} from "./folder-sync";
import { archive, example, type Files } from "./generate";
import {
  library,
  makeBlock,
  projectSchema,
  type Block,
  type Project,
} from "./model";
import { sitePages, openPage } from "./pages";
import { references, sourceCandidates } from "./modules";
import { keyOf } from "./identity";

type LocalEdit = {
  path: string;
  local: string;
  studio: string;
  conflict: boolean;
  code: boolean;
};
export type Incoming = {
  compareAll: boolean;
  patch: Partial<Project>;
  edits: LocalEdit[];
  skipped: string[];
  automatic: boolean;
};
const normalize = (s: string) => s.replaceAll("\r\n", "\n").trim();

// Only accept text as editable fields if Studio regenerates the exact file.
// Anything more complex needs an explicit code import.
function recoverFields(block: Block, p: Project, local: string) {
  if (block.code !== undefined) return;
  const initial = example(block, p, true);
  const strings = /"(?:[^"\\]|\\.)*"/g;
  const source = normalize(initial.code),
    target = normalize(local);
  if (source.replace(strings, '""') !== target.replace(strings, '""')) return;
  const before = source.match(strings) ?? [],
    after = target.match(strings) ?? [];
  if (before.length !== after.length) return;
  const props = { ...block.props };
  for (let i = 0; i < before.length; i++) {
    if (before[i] === after[i]) continue;
    let found = false;
    for (const key of Object.keys(initial.fields)) {
      if (JSON.stringify(block.props[key] ?? initial.fields[key]) !== before[i])
        continue;
      const candidate = {
        ...block,
        props: { ...props, [key]: JSON.parse(after[i]) },
      };
      const test = example(candidate, p, true).code.match(strings);
      if (test?.[i] === after[i]) {
        props[key] = candidate.props[key];
        found = true;
        break;
      }
    }
    if (!found) return;
  }
  const next = { ...block, props };
  return normalize(example(next, p, true).code) === target ? next : undefined;
}

function settings(path: string, text: string): Partial<Project> {
  const patch: Partial<Project> = {};
  if (path === "src/config/site.ts") {
    const data = JSON.parse(
      text
        .trim()
        .replace(/^export\s+const\s+siteConfig\s*=\s*/, "")
        .replace(/;$/, ""),
    );
    for (const key of [
      "name",
      "description",
      "email",
      "phone",
      "address",
      "website",
      "logo",
    ] as const)
      if (typeof data[key] === "string") patch[key] = data[key];
  } else if (path === "src/app/globals.css") {
    const theme = text.split(":root,html.dark,html.light{")[1] ?? "";
    for (const key of ["primary", "secondary"] as const) {
      const value = theme.match(
        new RegExp("--" + key + ":\\s*(#[a-f0-9]{6})\\s*;", "i"),
      )?.[1];
      if (value) patch[key] = value;
    }
    const radius = theme.match(/--radius-lg:\s*(\d+)px;/);
    if (radius) patch.radius = Number(radius[1]);
  }
  return patch;
}

function routeBlocks(text: string, old: Block[]) {
  const layers = text.match(/<Effects layers=\{(.+)\} \/>/)?.[1];
  let effects: Record<string, Block["elements"]> = {};
  if (layers) {
    try {
      effects = JSON.parse(layers);
    } catch {
      return;
    }
  }
  const imports = new Map(
    Array.from(
      text.matchAll(/import\s+(\w+)\s+from\s+["']@\/blocks\/([\w-]+)["']/g),
      (m) => [m[1], m[2]],
    ),
  );
  const rows = Array.from(
    text.matchAll(
      /<div\s+data-layer=\{["']([\w-]+)["']\}([^>]+)>\s*<(\w+)\s*\/>/g,
    ),
  );
  if (!rows.length || rows.length !== (text.match(/data-layer=/g) ?? []).length)
    return;
  const list: Block[] = [];
  for (const [, uid, attrs, component] of rows) {
    const key = imports.get(component);
    if (!key?.endsWith("-" + uid) || list.some((b) => b.uid === uid)) return;
    const id = key.slice(0, -uid.length - 1);
    if (!Object.hasOwn(library, id)) return;
    const block = old.find((b) => keyOf(b) === key) ?? {
      ...makeBlock(id),
      uid,
    };
    const anchor = attrs.match(/\bid=\{?["']([\w-]+)["']/)?.[1] ?? "";
    const padding = attrs.match(/paddingBlock:\s*(\d+)/)?.[1];
    const motion = attrs.match(/wc-block wc-(all|desktop|mobile) wc-(\w+)/);
    const mobile = attrs.match(/"--mobile-space":\s*"(\d+)px"/);
    const duration = attrs.match(/animationDuration:\s*"(\d+)ms"/);
    const delay = attrs.match(/animationDelay:\s*"(\d+)ms"/);
    const align = attrs.match(/textAlign:\s*"(left|right|center)"/)?.[1];
    const parsed = projectSchema.shape.blocks.element.safeParse({
      ...block,
      hidden: false,
      anchor,
      ...(motion
        ? {
            motion: motion[2],
            visibility: motion[1][0].toUpperCase() + motion[1].slice(1),
            background: attrs.match(/data-bg=\{"(#[\da-f]+)"\}/i)?.[1],
            align: align ? align[0].toUpperCase() + align.slice(1) : undefined,
            elements: effects?.[uid],
          }
        : {}),
      mobileSpace: mobile ? Number(mobile[1]) : block.mobileSpace,
      duration: duration ? Number(duration[1]) : block.duration,
      delay: delay ? Number(delay[1]) : block.delay,
      space: padding ? Number(padding) : block.space,
    });
    if (!parsed.success) return;
    list.push(parsed.data);
  }
  // Keep removed layers recoverable in Studio.
  return [
    ...list,
    ...old
      .filter((b) => !list.some((x) => x.uid === b.uid))
      .map((b) => ({ ...b, hidden: true })),
  ];
}

export async function incomingChanges(
  root: FileSystemDirectoryHandle,
  p: Project,
  files: Files,
  css: string,
  compareAll = false,
): Promise<Incoming> {
  const { meta } = await verifyFolder(root, p.uid);
  const expected = projectFiles(archive(p, files, css));
  const edits: LocalEdit[] = [],
    skipped: string[] = [];
  const patch: Partial<Project> = {};
  const pages = sitePages(p).map((x) => ({ ...x, blocks: [...x.blocks] }));
  const overrides = { ...p.overrides };
  const seen = new Set<string>();
  async function difference(path: string, restore = false) {
    if (seen.has(path)) return;
    seen.add(path);
    const local = await readLocal(root, path);
    const studio = expected[path] ?? "";
    const last = meta.hashes?.[path];
    if (local === null) {
      if (last) skipped.push(path + " (missing)");
      return;
    }
    if (normalize(local) === normalize(studio)) return;
    if (!compareAll && !restore && last && (await fingerprint(local)) === last)
      return;
    return {
      path,
      local,
      studio,
      conflict: !last || (await fingerprint(studio)) !== last,
      code: false,
    };
  }
  for (const path of ["src/config/site.ts", "src/app/globals.css"]) {
    const edit = await difference(path);
    if (!edit) continue;
    try {
      const values = settings(path, edit.local);
      if (
        !Object.entries(values).some(([k, v]) => p[k as keyof Project] !== v)
      ) {
        skipped.push(path);
        continue;
      }
      projectSchema.parse({ ...p, ...values });
      Object.assign(patch, values);
      edits.push(edit);
    } catch {
      skipped.push(path);
    }
  }
  const routes = new Set<string>(pages.map((x) => x.slug));
  const app = await (
    await root.getDirectoryHandle("src")
  ).getDirectoryHandle("app");
  if ("entries" in app && typeof app.entries === "function") {
    for await (const [name, handle] of app.entries()) {
      if (
        handle.kind === "directory" &&
        typeof name === "string" &&
        /^(?!api$)[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) &&
        name.length <= 80
      )
        routes.add(name);
    }
  }
  if (Array.isArray(meta.routes))
    for (const route of meta.routes)
      if (
        typeof route === "string" &&
        /^\/(?!api$)[a-z0-9]+(?:-[a-z0-9]+)*$/.test(route)
      )
        routes.add(route.slice(1));
  for (const slug of routes) {
    let page = pages.find((x) => x.slug === slug);
    const path = "src/app/" + (slug ? slug + "/" : "") + "page.tsx";
    const edit = await difference(path, !page);
    if (!edit) continue;
    const blocks = routeBlocks(edit.local, page?.blocks ?? []);
    if (!blocks) {
      skipped.push(path);
      continue;
    }
    if (!page) {
      page = {
        slug,
        title: slug.replaceAll("-", " ").replace(/^./, (s) => s.toUpperCase()),
        blocks: [],
      };
      pages.push(page);
    }
    if (JSON.stringify(page.blocks) === JSON.stringify(blocks)) {
      skipped.push(path);
      continue;
    }
    page.blocks = blocks;
    edits.push({ ...edit, conflict: true });
  }
  for (const page of pages) {
    const current = { ...p, ...patch, ...openPage(pages, page.slug) };
    for (const [i, block] of page.blocks.entries()) {
      if (block.hidden) continue;
      const path = "src/blocks/" + keyOf(block) + ".tsx";
      const edit = await difference(path, !expected[path]);
      if (!edit) continue;
      const recovered = recoverFields(block, current, edit.local);
      if (recovered) page.blocks[i] = recovered;
      else {
        page.blocks[i] = { ...block, code: edit.local };
        edit.code = true;
      }
      edits.push(edit);
    }
  }
  for (const path of Object.keys(files)) {
    if (!expected[path] && !meta.files?.includes(path)) continue;
    const edit = await difference(path, !expected[path]);
    if (!edit) continue;
    if (!expected[path] && normalize(edit.local) === normalize(files[path]))
      continue;
    overrides[path] = edit.local;
    edits.push({ ...edit, code: true });
  }
  // A local block may compose another block without placing it on the page.
  // Follow only its referenced source files, never arbitrary workspace files.
  const queue = new Map<string, string>();
  for (const page of pages) {
    for (const block of page.blocks) {
      if (!block.hidden && block.code !== undefined)
        queue.set("src/blocks/" + keyOf(block) + ".tsx", block.code);
    }
  }
  const active = new Set(
    pages.flatMap((page) =>
      page.blocks
        .filter((b) => !b.hidden)
        .map((b) => "src/blocks/" + keyOf(b) + ".tsx"),
    ),
  );
  for (const [path, source] of Object.entries(overrides))
    if (expected[path] || edits.some((e) => e.path === path))
      queue.set(path, source);

  const visited = new Set([...active, "src/config/site.ts"]);
  const pending = new Map<string, string | null>();
  async function localSource(path: string) {
    if (!pending.has(path)) pending.set(path, await readLocal(root, path));
    return pending.get(path);
  }
  for (const [from, source] of queue) {
    for (const ref of references(source)) {
      const candidates = sourceCandidates(ref, from);
      for (const path of candidates) {
        if (visited.has(path)) break;
        if (
          /^src\/app\/(?:api\/|.*\/)?(?:layout|route|page)\.[jt]sx?$/.test(
            path,
          ) ||
          path.startsWith("src/app/api/")
        )
          throw Error("Server or route import requires local preview: " + path);
        const local = await localSource(path);
        if (
          local == null &&
          !Object.hasOwn(files, path) &&
          !Object.hasOwn(overrides, path)
        )
          continue;
        visited.add(path);
        if (visited.size > active.size + 500)
          throw Error("Too many imported files to preview.");
        const studio = overrides[path] ?? files[path];
        if (local != null && local !== studio && !seen.has(path)) {
          const last = meta.hashes?.[path];
          if (
            studio == null ||
            !expected[path] ||
            compareAll ||
            !last ||
            (await fingerprint(local)) !== last
          ) {
            overrides[path] = local;
            edits.push({
              path,
              local,
              studio: studio ?? "",
              code: true,
              conflict:
                studio != null &&
                (!last || (await fingerprint(studio)) !== last),
            });
          }
        }
        if (overrides[path] == null && files[path] == null)
          throw Error("Missing dependency: " + path + " from " + from);
        queue.set(path, overrides[path] ?? files[path]);
        break;
      }
    }
  }
  if (edits.length) {
    Object.assign(patch, openPage(pages, p.activePage?.slug ?? ""), {
      overrides,
    });
    const result = projectSchema.parse({ ...p, ...patch });
    const output = projectFiles(archive(result, files, css));
    for (const edit of edits)
      if (normalize(output[edit.path] ?? "") !== normalize(edit.local)) {
        edit.conflict = true;
        skipped.push(edit.path + " (only supported fields will load)");
      }
  }
  return {
    compareAll,
    edits,
    patch,
    skipped,
    automatic:
      !compareAll &&
      edits.length > 0 &&
      edits.every((e) => !e.conflict && !e.code),
  };
}
