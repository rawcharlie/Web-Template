import { parse } from "@babel/parser";
import { archive, type Files } from "./generate";
import { keyOf } from "./identity";
import type { Project, Block } from "./model";
import { planSync, projectFiles, readLocal, type Plan } from "./folder-sync";

function parsePage(source: string) {
  return parse(source, { sourceType: "module", plugins: ["typescript", "jsx"] })
    .program;
}

// Insert into the original text so local handlers, comments and formatting survive.
function insertLayer(local: string, generated: string, block: Block) {
  const program = parsePage(local);
  const positions: number[] = [];
  function walk(node: unknown) {
    if (!node || typeof node !== "object") return;
    const el = node as {
      type?: string;
      closingElement?: { name?: { name?: string }; start: number };
    };
    if (el.type === "JSXElement" && el.closingElement?.name?.name === "main")
      positions.push(el.closingElement.start);
    for (const value of Object.values(node)) walk(value);
  }
  walk(program);
  if (positions.length !== 1)
    throw Error("Add to local needs one <main> in the page. No files changed.");
  const id = block.uid.replace(/-/g, "");
  const name = "StudioBlock" + id;
  if (
    local.includes(block.uid) ||
    local.includes(keyOf(block)) ||
    local.includes(name)
  )
    throw Error(
      "This block is already on the page. Duplicate it in Studio to add another.",
    );
  const lines = generated.split("\n");
  const layer = lines.find((line) => line.startsWith("<div data-layer="));
  if (!layer) throw Error("Choose a visible block.");
  const imports = lines.filter((l) =>
    /^import (Block0 |Effects |\{ .* as Backdrop0 )/.test(l),
  );
  const effect = lines.find((l) => l.startsWith("<Effects layers=")) ?? "";
  const rename = (s: string) =>
    s.replace(/\b(Block0|Effects|Backdrop0)\b/g, (token) =>
      token === "Block0" ? name : name + token,
    );
  const importAt =
    program.directives.at(-1)?.end ?? program.interpreter?.end ?? 0;
  const pos = positions[0];
  const updated =
    local.slice(0, importAt) +
    "\n" +
    imports.map(rename).join("\n") +
    "\n" +
    local.slice(importAt, pos) +
    "\n" +
    effect.replace("<Effects ", "<" + name + "Effects ") +
    layer
      .replace("<Block0/>", "<" + name + "/>")
      .replace("<Backdrop0 ", "<" + name + "Backdrop0 ") +
    "\n" +
    local.slice(pos);
  parsePage(updated);
  return updated;
}

export async function planLocalAddition(
  root: FileSystemDirectoryHandle,
  p: Project,
  block: Block,
  files: Files,
  css: string,
): Promise<Plan> {
  if (block.hidden) throw Error("Choose a visible block.");
  const path =
    "src/app/" +
    (p.activePage?.slug ? p.activePage.slug + "/" : "") +
    "page.tsx";
  const local = await readLocal(root, path);
  if (!local) throw Error("Open an existing local page before adding a block.");
  const entries = archive(
    { ...p, blocks: [block], activePage: undefined, otherPages: undefined },
    files,
    css,
  );
  const generated = projectFiles(entries);
  const plan = await planSync(root, p.uid, entries);
  const after = insertLayer(local, generated["src/app/page.tsx"], block);
  // Keep the full-site manifest as the last full sync baseline. This is a local edit.
  const changes = plan.changes.filter(
    (c) =>
      c.path === "package.json" ||
      (c.before === null &&
        c.path.startsWith("src/") &&
        !c.path.startsWith("src/app/")),
  );
  const blockPath = "src/blocks/" + keyOf(block) + ".tsx";
  const existing = await readLocal(root, blockPath);
  if (existing !== null && existing !== generated[blockPath])
    throw Error(
      "This block file already has local edits. Duplicate the block to add a separate copy.",
    );
  changes.push({ path, before: local, after });
  return {
    changes,
    missing: plan.missing,
    preserved: plan.changes
      .filter(
        (c) =>
          c.before !== null &&
          c.path.startsWith("src/") &&
          c.path !== path &&
          c.after !== null,
      )
      .map((c) => c.path),
  };
}
