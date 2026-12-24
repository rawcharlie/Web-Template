import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { createRequire } from "node:module";
import { buildSync } from "esbuild";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

const ROOT = path.resolve(process.cwd());
const SRC = path.join(ROOT, "src");

function collectFiles(dir, result = []) {
  if (!existsSync(dir)) return result;
  for (const entry of readdirSync(dir)) {
    const fullPath = path.join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      collectFiles(fullPath, result);
    } else if (fullPath.endsWith(".ts") || fullPath.endsWith(".tsx")) {
      result.push(fullPath);
    }
  }
  return result;
}

function parseRegistryEntries() {
  const registrySource = readFileSync(
    path.join(SRC, "registry", "index.ts"),
    "utf8"
  );
  const startIndex = registrySource.indexOf("export const REGISTRY_ITEMS");
  const endIndex = registrySource.indexOf("export function getItemsByCategory");
  assert.ok(startIndex !== -1, "REGISTRY_ITEMS export not found");
  const slice = registrySource.slice(
    startIndex,
    endIndex !== -1 ? endIndex : undefined
  );

  const entries = [];
  const blockRegex =
    /^    id:\s*"([^"]+)"[\s\S]*?^    category:\s*"([^"]+)"[\s\S]*?^    sourcePath:\s*"([^"]+)"/gm;

  let match;
  while ((match = blockRegex.exec(slice)) !== null) {
    entries.push({
      id: match[1],
      category: match[2],
      sourcePath: match[3],
    });
  }
  return entries;
}

test("cn utility behavior matches clsx + tailwind-merge contract", () => {
  const cn = (...inputs) => twMerge(clsx(inputs));
  assert.equal(cn("px-2 py-1", "px-4"), "py-1 px-4");
  assert.equal(cn("text-sm", false && "text-lg", undefined, "font-medium"), "text-sm font-medium");
  assert.equal(cn("bg-primary", "bg-destructive"), "bg-destructive");
});

test("every registered item has a unique ID, valid category, and existing source file", () => {
  const entries = parseRegistryEntries();
  const allowedCategories = new Set([
    "backgrounds",
    "text",
    "interactive",
    "effects",
    "galleries",
    "motion",
    "3d",
    "ui",
    "forms",
    "feedback",
    "navigation",
    "sections",
    "templates",
  ]);

  assert.ok(entries.length >= 49, `Expected at least 49 entries, found ${entries.length}`);

  const seenIds = new Set();
  for (const entry of entries) {
    assert.ok(!seenIds.has(entry.id), `Duplicate registry id: ${entry.id}`);
    seenIds.add(entry.id);

    assert.ok(
      allowedCategories.has(entry.category),
      `Invalid category "${entry.category}" on item "${entry.id}"`
    );

    const absoluteSource = path.resolve(ROOT, entry.sourcePath);
    const relativeToSrc = path.relative(SRC, absoluteSource);
    assert.ok(
      !relativeToSrc.startsWith("..") && !path.isAbsolute(relativeToSrc),
      `Source path escapes src/: ${entry.sourcePath}`
    );
    assert.ok(
      existsSync(absoluteSource),
      `Missing source file for "${entry.id}": ${entry.sourcePath}`
    );
  }
});

test("every non-template registry entry has a live preview case", () => {
  const entries = parseRegistryEntries().filter((e) => e.category !== "templates");
  const previewMapSource = readFileSync(
    path.join(SRC, "components", "showcase", "registry-preview-map.tsx"),
    "utf8"
  );

  for (const entry of entries) {
    assert.ok(
      previewMapSource.includes(`case "${entry.id}":`),
      `Missing preview map case for "${entry.id}"`
    );
  }
});

test("every template registry entry has a standalone preview slug", () => {
  const templates = parseRegistryEntries().filter((e) => e.category === "templates");
  const previewRouteSource = readFileSync(
    path.join(SRC, "app", "templates", "preview", "[slug]", "page.tsx"),
    "utf8"
  );

  assert.deepEqual(templates.map(t => t.id).sort(), ["ai-saas-launch","bento-portfolio","cinematic-portfolio","creative-agency","horizontal-portfolio","interactive-studio-showcase","motion-portfolio","product-showcase"]);
  for (const template of templates) {
    assert.ok(
      previewRouteSource.includes(`"${template.id}"`),
      `Missing standalone preview slug for template "${template.id}"`
    );
  }
});

test("each downloadable template includes its home page, layout and local imports", async () => {
  const bundle = buildSync({
    stdin: {
      contents: 'export * from "./src/registry/source-loader"; export { getItemsByCategory } from "./src/registry";',
      resolveDir: ROOT,
    },
    platform: "node",
    format: "cjs",
    bundle: true,
    write: false,
    external: ["server-only"],
  });
  const mod = { exports: {} };
  const require = createRequire(import.meta.url);
  new Function("module", "require", bundle.outputFiles[0].text)(
    mod, (name) => name === "server-only" ? {} : require(name)
  );
  const { getItemsByCategory, getCopyManifestMap, getTemplateBundleMap } = mod.exports;
  const items = getItemsByCategory("templates");
  const kits = await getTemplateBundleMap(items, await getCopyManifestMap(items));
  for (const item of items) {
    const paths = new Map(kits[item.id].map(({ path, content }) => [
      path.slice(path.indexOf("/") + 1), content,
    ]));
    assert.equal(paths.size, kits[item.id].length);
    assert.match(paths.get("src/app/layout.tsx"), /import "\.\/globals\.css"/);
    assert.ok(paths.get("src/app/globals.css"));
    const page = paths.get("src/app/page.tsx");
    const name = item.usageExample.match(/^<(\w+)/)[1];
    assert.ok(page.includes(`<${name} />`), item.id);
    assert.ok(page.includes(item.sourcePath.replace(/^src/, "@").replace(/\.tsx$/, "")), item.id);
    for (const [file, content] of paths) {
      if (!/\.tsx?$/.test(file)) continue;
      for (const [, alias] of content.matchAll(/from\s+["']@\/([^"']+)["']/g)) {
        assert.ok([".tsx", ".ts", "/index.ts", "/index.tsx"].some(
          suffix => paths.has("src/" + alias + suffix)
        ), `${item.id}: ${file} missing ${alias}`);
      }
    }
  }
});

test("reusable components, sections, and templates never import showcase or registry code", () => {
  const dirs = [
    path.join(SRC, "components", "ui"),
    path.join(SRC, "components", "forms"),
    path.join(SRC, "components", "feedback"),
    path.join(SRC, "components", "navigation"),
    path.join(SRC, "components", "effects"),
    path.join(SRC, "components", "galleries"),
    path.join(SRC, "components", "motion"),
    path.join(SRC, "components", "app-ui"),
    path.join(SRC, "components", "three"),
    path.join(SRC, "sections"),
    path.join(SRC, "templates"),
  ];

  const files = dirs.flatMap((dir) => collectFiles(dir));
  assert.ok(files.length > 0, "Expected reusable source files to exist");

  for (const file of files) {
    const contents = readFileSync(file, "utf8");
    const rel = path.relative(ROOT, file);
    assert.ok(
      !contents.includes("components/showcase"),
      `Forbidden showcase import in ${rel}`
    );
    assert.ok(
      !contents.includes("@/registry"),
      `Forbidden registry import in ${rel}`
    );
  }
});

test("AI discovery and MCP tools recommend valid registered components", () => {
  const bundle = buildSync({
    stdin: {
      contents:
        'export { recommendComponents } from "./src/lib/ai-discovery"; export { executeMcpTool, MCP_TOOLS } from "./src/lib/mcp-manifest";',
      resolveDir: ROOT,
    },
    platform: "node",
    format: "cjs",
    bundle: true,
    write: false,
    external: ["server-only"],
  });
  const mod = { exports: {} };
  const require = createRequire(import.meta.url);
  new Function("module", "require", bundle.outputFiles[0].text)(
    mod,
    (name) => (name === "server-only" ? {} : require(name))
  );
  const { recommendComponents, executeMcpTool, MCP_TOOLS } = mod.exports;
  assert.ok(MCP_TOOLS.length >= 4);

  const rec = recommendComponents("3d webgl portfolio with magnetic buttons", 5, "https://webcraft.local");
  assert.ok(rec.items.length > 0);
  assert.match(rec.installCommand, /^npx shadcn@latest add https:\/\/webcraft\.local\/r\//);

  const searchRes = executeMcpTool("search_components", { query: "kpi" }, "https://webcraft.local");
  assert.ok(searchRes.count >= 1);
  assert.ok(searchRes.items.some((item) => item.id === "kpi-metric-grid"));

  const tokensRes = executeMcpTool("get_design_tokens", {});
  assert.ok(tokensRes.themePresets.length >= 5);
  assert.ok(tokensRes.radiusPresets.length >= 3);
});
