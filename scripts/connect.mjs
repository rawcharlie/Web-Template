#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import ts from "typescript";
import { parseArgs } from "node:util";

const { values: options } = parseArgs({
  options: {
    target: { type: "string" },
    bundle: { type: "string" },
    branch: { type: "string" },
    apply: { type: "boolean" },
    diff: { type: "boolean" },
    rename: { type: "string" },
  },
});
function requireThat(condition, text) {
  if (!condition) throw Error(text);
}
function dir(p) {
  requireThat(
    p,
    "Usage: node scripts/connect.mjs --target <client repo> --bundle <extracted folder> [--diff] [--apply --branch feature/name]",
  );
  return fs.realpathSync(p);
}
const repo = dir(options.target),
  bundle = dir(options.bundle);
function safe(root, key) {
  const parts = key.split("/");
  requireThat(
    parts.every((s) => /^[a-zA-Z0-9_][\w.-]*$/.test(s) && !s.endsWith(".")),
    "Unsafe filename " + key,
  );
  let out = root;
  for (const part of parts) {
    out = path.join(out, part);
    try {
      requireThat(
        !fs.lstatSync(out).isSymbolicLink(),
        "Refusing symbolic link " + out,
      );
    } catch (e) {
      if (e.code !== "ENOENT") throw e;
    }
  }
  return out;
}
const git = (...args) =>
  execFileSync("git", args, { cwd: repo, encoding: "utf8" }).trim();
const json = (root, file) =>
  JSON.parse(fs.readFileSync(safe(root, file), "utf8"));
requireThat(
  fs.realpathSync(git("rev-parse", "--show-toplevel")) === repo,
  "Select the Git root",
);
const pkg = json(repo, "package.json"),
  deps = { ...pkg.dependencies, ...pkg.devDependencies };
requireThat(
  deps.next && deps.tailwindcss,
  "Expected a Next.js and Tailwind project",
);
const tsconfig = ts.readConfigFile(
  safe(repo, "tsconfig.json"),
  ts.sys.readFile,
).config;
const paths = tsconfig?.compilerOptions?.paths || {};
const alias = Object.keys(paths).find(
  (k) =>
    /^[@~\w-]+\/\*$/.test(k) && paths[k][0].replace(/^\.\//, "") === "src/*",
);
requireThat(alias, "Expected a TypeScript path alias targeting src/*");
const manifests = fs
  .readdirSync(bundle)
  .filter((s) => s.endsWith("-webcraft.manifest.json"));
requireThat(
  manifests.length === 1,
  "Select the inner folder containing one WebCraft component manifest",
);
const manifest = json(bundle, manifests[0]);
const { scope } = manifest,
  dest = options.rename || scope;
requireThat(
  [scope, dest].every((s) => typeof s === "string" && /^[\w-]+$/.test(s)),
  "Invalid namespace",
);
const manager =
  ["pnpm-lock.yaml", "yarn.lock", "bun.lock"]
    .find((f) => fs.existsSync(path.join(repo, f)))
    ?.split(/[-.]/)[0] || "npm";
console.log(
  "Project",
  pkg.name,
  "· branch",
  git("branch", "--show-current"),
  "· Next",
  deps.next,
  "· Tailwind",
  deps.tailwindcss,
  "·",
  manager,
  "·",
  alias,
);
const missing = manifest.dependencies
  .concat("tw-animate-css")
  .filter((n) => !deps[n]);
if (missing.length)
  console.log("Missing packages to review:", missing.join(", "));
const prefix = "src/webcraft/" + scope + "/",
  out = "src/webcraft/" + dest + "/";
const files = manifest.files.filter(
  (f) => f.startsWith(prefix) && /\.[jt]sx?$/.test(f),
);
requireThat(
  files.includes(prefix + "blocks/assembled-page.tsx"),
  "Incomplete component bundle",
);
files.push("webcraft-" + scope + ".css");
let conflicts = 0;
const plan = [];
for (const file of files) {
  const src = safe(bundle, file),
    name = file.endsWith(".css")
      ? out + "theme.css"
      : out + file.slice(prefix.length),
    target = safe(repo, name);
  requireThat(fs.statSync(src).isFile(), "Expected source file");
  const content = fs
    .readFileSync(src, "utf8")
    .replaceAll(
      "@/webcraft/" + scope + "/",
      alias.slice(0, -1) + "webcraft/" + dest + "/",
    );
  const exists = fs.existsSync(target);
  const action = !exists
    ? "CREATE"
    : fs.readFileSync(target, "utf8") === content
      ? "SKIP"
      : "CONFLICT";
  console.log(action, name);
  if (action === "CONFLICT") conflicts++;
  if (options.diff && action !== "SKIP") {
    const before = exists ? fs.readFileSync(target, "utf8").split("\n") : [];
    const after = content.split("\n");
    for (let i = 0; i < Math.max(before.length, after.length); i++)
      if (before[i] !== after[i]) {
        if (i < before.length) console.log("-", before[i]);
        if (i < after.length) console.log("+", after[i]);
      }
  }
  if (!exists) plan.push({ target, content });
}
requireThat(
  !conflicts,
  "Changes would overwrite client code. Use --rename <new-name> or merge manually.",
);
console.log(
  "Entry:",
  alias.slice(0, -1) + "webcraft/" + dest + "/blocks/assembled-page",
  "· Review theme.css and merge needed tokens into your global CSS.",
);
if (!options.apply)
  console.log(
    "Dry run only. Add --apply --branch feature/your-name after review.",
  );
else if (plan.length) {
  requireThat(
    /^feature\/[A-Za-z0-9_-]+$/.test(options.branch || ""),
    "Supply a NEW feature/<name> branch",
  );
  requireThat(
    !git("status", "--porcelain"),
    "Commit or stash outstanding work before applying",
  );
  for (const { target } of plan)
    requireThat(
      !git(
        "ls-files",
        "--others",
        "--ignored",
        "--exclude-standard",
        "--",
        target,
      ),
      "Ignored target",
    );
  git("switch", "-c", options.branch);
  for (const { target, content } of plan) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content, { flag: "wx" });
  }
  console.log(
    "Added files on",
    options.branch,
    "without committing. Review dependencies, CSS and routes before building.",
  );
  if (
    !missing.length &&
    fs.existsSync(path.join(repo, "node_modules/typescript/bin/tsc"))
  )
    execFileSync(
      process.execPath,
      ["node_modules/typescript/bin/tsc", "--noEmit", "--incremental", "false"],
      { cwd: repo, stdio: "inherit" },
    );
}
