import type { ZipFileEntry } from "@/lib/zip";

const manifest = "webcraft.manifest.json";
const page = "src/app/page.tsx";
export type Change = {
  path: string;
  before: string | null;
  after: string | null;
  conflict?: boolean;
};
export type Plan = {
  changes: Change[];
  preserved: string[];
  missing: string[];
};

function validate(path: string) {
  if (
    path !== manifest &&
    path !== "package.json" &&
    !/^src\/(?:[\w.-]+\/)*[\w.-]+\.(?:tsx?|jsx?|css|json)$/.test(path)
  )
    throw Error("Unsupported sync path: " + path);
  if (path.split("/").some((x) => x === "." || x === ".."))
    throw Error("Invalid path");
}
async function locate(
  root: FileSystemDirectoryHandle,
  path: string,
  create: boolean,
) {
  validate(path);
  const parts = path.split("/");
  const name = parts.pop()!;
  let dir = root;
  for (const part of parts)
    dir = await dir.getDirectoryHandle(part, { create });
  return { dir, name };
}
export async function readLocal(root: FileSystemDirectoryHandle, path: string) {
  try {
    const { dir, name } = await locate(root, path, false);
    const file = await (await dir.getFileHandle(name)).getFile();
    return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(
      await file.arrayBuffer(),
    );
  } catch (error) {
    if (error instanceof DOMException && error.name === "NotFoundError")
      return null;
    throw error;
  }
}
export async function verifyFolder(
  root: FileSystemDirectoryHandle,
  uid: string,
) {
  const raw = await readLocal(root, manifest);
  if (!raw)
    throw Error(
      "Select the extracted Next.js folder containing webcraft.manifest.json and package.json.",
    );
  const meta = JSON.parse(raw);
  if (
    meta.version !== 2 ||
    (meta.scope !== uid + "-page" &&
      !meta.blocks?.some((b: { id: string }) =>
        meta.scope?.startsWith(uid + "-" + b.id + "-"),
      ))
  )
    throw Error(
      "This folder belongs to a different project. Select the matching Studio export.",
    );
  if (
    !(await readLocal(root, "package.json")) ||
    (await readLocal(root, page)) === null
  )
    throw Error("Select a complete Next.js project export.");
  return { raw, meta };
}
export async function fingerprint(text: string) {
  const data = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return Array.from(new Uint8Array(data), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}
export function projectFiles(entries: ZipFileEntry[]) {
  return Object.fromEntries(
    entries.map((f) => [f.path.slice(f.path.indexOf("/") + 1), f.content]),
  );
}
export async function stampExport(entries: ZipFileEntry[]) {
  if (!globalThis.crypto?.subtle) return entries;
  const files = projectFiles(entries);
  const meta = JSON.parse(files[manifest]);
  const hashes: Record<string, string> = {};
  for (const path of meta.files)
    if (path.startsWith("src/")) hashes[path] = await fingerprint(files[path]);
  return entries.map((f) =>
    f.path.endsWith("/" + manifest)
      ? {
          ...f,
          content: JSON.stringify(
            { ...meta, hashes, studioAnchors: anchorKeys(files[page]) },
            null,
            2,
          ),
        }
      : f,
  );
}

// Retain a local deep link when the corresponding Studio block has no anchor.
function anchorKeys(text: string) {
  return Array.from(
    text.matchAll(/<div data-layer=\{"([\w-]+)"\} id=\{"[\w-]+"\}/g),
    (m) => m[1],
  );
}
function anchors(local: string, generated: string, previous: string[]) {
  const pattern = /<div data-layer=\{"([\w-]+)"\} id=(\{"[\w-]+"\}|"[\w-]+")/g;
  const ids = new Map(Array.from(local.matchAll(pattern), (m) => [m[1], m[2]]));
  const used = new Set(
    Array.from(generated.matchAll(pattern), (m) => m[2].replace(/\W/g, "")),
  );
  return generated.replace(
    /<div data-layer=\{"([\w-]+)"\} id=\{undefined\}/g,
    (line, key) => {
      const id = ids.get(key);
      if (!id || used.has(id.replace(/\W/g, "")) || previous.includes(key))
        return line;
      used.add(id.replace(/\W/g, ""));
      return line.replace("{undefined}", id);
    },
  );
}
export async function planSync(
  root: FileSystemDirectoryHandle,
  uid: string,
  entries: ZipFileEntry[],
): Promise<Plan> {
  const { raw, meta } = await verifyFolder(root, uid);
  const files = projectFiles(entries);
  const next = JSON.parse(files[manifest]);
  if (!next.scope.startsWith(uid + "-"))
    throw Error("Project changed. Reconnect the folder.");
  const hashes: Record<string, string> = {};
  const changes: Change[] = [],
    preserved: string[] = [],
    missing: string[] = [];
  for (const path of next.files) {
    if (!path.startsWith("src/")) continue;
    const before = await readLocal(root, path);
    let after = files[path];
    if (path === page && before)
      after = anchors(before, after, meta.studioAnchors ?? []);
    const last = meta.hashes?.[path];
    const hash = await fingerprint(after);
    hashes[path] = hash;
    if (before === after) continue;
    if (last === hash && before !== null) {
      preserved.push(path);
      continue;
    }
    const conflict =
      before === null
        ? Boolean(last)
        : !last || (await fingerprint(before)) !== last;
    changes.push({ path, before, after, conflict });
  }
  for (const path of Object.keys(meta.hashes ?? {})) {
    if (
      !/^src\/app\/[a-z0-9-]+\/page\.tsx$/.test(path) ||
      Object.hasOwn(files, path)
    )
      continue;
    const before = await readLocal(root, path);
    if (before !== null)
      changes.push({ path, before, after: null, conflict: true });
  }
  const pkg = await readLocal(root, "package.json");
  if (!pkg) throw Error("Missing package.json");
  const local = JSON.parse(pkg);
  const required = JSON.parse(files["package.json"]).dependencies;
  if (!local.dependencies) local.dependencies = {};
  for (const name of Object.keys(required)) {
    if (local.dependencies[name] || local.devDependencies?.[name]) continue;
    local.dependencies[name] = required[name];
    missing.push(name);
  }
  if (missing.length)
    changes.push({
      path: "package.json",
      before: pkg,
      after: JSON.stringify(local, null, 2) + "\n",
    });
  const after = JSON.stringify(
    {
      ...meta,
      ...next,
      routes: next.routes,
      hashes,
      studioAnchors: anchorKeys(files[page]),
    },
    null,
    2,
  );
  if (after !== raw) changes.push({ path: manifest, before: raw, after });
  return { changes, preserved, missing };
}
async function write(root: FileSystemDirectoryHandle, change: Change) {
  const { path, before, after } = change;
  if ((await readLocal(root, path)) !== before)
    throw Error(path + " changed on disk. Review again.");
  const { dir, name } = await locate(root, path, true);
  if (after === null) return dir.removeEntry(name);
  const handle = await dir.getFileHandle(name, { create: true });
  try {
    const stream = await handle.createWritable();
    try {
      await stream.write(after);
      await stream.close();
    } catch (e) {
      await stream.abort().catch(() => {});
      throw e;
    }
  } catch (e) {
    if (before === null && (await readLocal(root, path)) === "")
      await dir.removeEntry(name);
    throw e;
  }
}
export function reverse(changes: Change[]) {
  return changes
    .slice()
    .reverse()
    .map(({ path, before, after }) => ({ path, before: after, after: before }));
}
export async function applyChanges(
  root: FileSystemDirectoryHandle,
  changes: Change[],
) {
  const done: Change[] = [];
  for (const change of changes) {
    if ((await readLocal(root, change.path)) !== change.before)
      throw Error(change.path + " changed on disk. Review again.");
  }
  try {
    for (const change of changes) {
      await write(root, change);
      done.push(change);
    }
  } catch (error) {
    let failed = false;
    for (const change of reverse(done))
      try {
        await write(root, change);
      } catch {
        failed = true;
      }
    if (failed)
      throw Error(
        "Partial sync. Check local files and the saved backup before retrying.",
      );
    throw error;
  }
}

// Observe file metadata only. Reading source and running it require review.
export async function folderSnapshot(root: FileSystemDirectoryHandle) {
  const entries = new Map<string, string>();
  async function scan(dir: FileSystemDirectoryHandle, prefix: string) {
    for await (const [name, handle] of (
      dir as FileSystemDirectoryHandle & {
        entries(): AsyncIterableIterator<
          [string, FileSystemFileHandle | FileSystemDirectoryHandle]
        >;
      }
    ).entries()) {
      if (name.startsWith(".") || name === "node_modules") continue;
      const path = prefix + name;
      if (handle.kind === "directory") {
        if (prefix || name === "src" || name === "public")
          await scan(handle, path + "/");
      } else {
        const file = await handle.getFile();
        entries.set(path, file.lastModified + ":" + file.size);
      }
    }
  }
  await scan(root, "");
  return entries;
}

export function changedPaths(
  before: Map<string, string>,
  after: Map<string, string>,
) {
  return Array.from(new Set([...before.keys(), ...after.keys()]))
    .filter((path) => before.get(path) !== after.get(path))
    .sort();
}
