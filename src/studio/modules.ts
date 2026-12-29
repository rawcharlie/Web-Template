import { parse } from "@babel/parser";
type Ref = { start: number; end: number; value: string };
const cache = new Map<string, Ref[]>();
export function importsOf(source: string) {
  const cached = cache.get(source);
  if (cached) return cached;
  const root = parse(source, {
    sourceType: "module",
    plugins: ["jsx", "typescript"],
    createImportExpressions: true,
  });
  const refs: Ref[] = [];
  function walk(value: unknown) {
    if (!value || typeof value !== "object") return;
    const node = value as {
      type: string;
      source?: Ref;
      callee?: { type: string; name?: string };
      arguments?: Ref[];
    };
    const literal = [
      "ImportDeclaration",
      "ExportNamedDeclaration",
      "ExportAllDeclaration",
      "ImportExpression",
    ].includes(node.type)
      ? node.source
      : node.type === "CallExpression" &&
          node.callee?.type === "Identifier" &&
          node.callee.name === "require"
        ? node.arguments?.[0]
        : null;
    if (literal && typeof literal.value === "string")
      refs.push({
        start: literal.start,
        end: literal.end,
        value: literal.value,
      });
    for (const [key, v] of Object.entries(value))
      if (!["loc", "extra", "comments", "tokens"].includes(key)) walk(v);
  }
  walk(root.program);
  if (cache.size > 160) cache.clear();
  cache.set(source, refs);
  return refs;
}
export const references = (s: string) => importsOf(s).map((r) => r.value);
export function rewrite(source: string, fn: (name: string) => string) {
  let out = source;
  for (const { start, end, value } of [...importsOf(source)].sort(
    (a, b) => b.start - a.start,
  )) {
    const next = fn(value);
    if (next !== value)
      out = out.slice(0, start) + JSON.stringify(next) + out.slice(end);
  }
  return out;
}
export function packages(sources: string[]) {
  const names = new Set<string>();
  for (const ref of sources.flatMap(references)) {
    if (/^(?:@\/|\.|\/|node:)/.test(ref)) continue;
    const name = ref
      .split("/")
      .slice(0, ref.startsWith("@") ? 2 : 1)
      .join("/");
    if (!/^(?:@[\w.-]+\/)?[\w-][\w.-]*$/.test(name))
      throw Error("Unsupported dependency: " + ref);
    if (!["next", "react", "react-dom"].includes(name)) names.add(name);
  }
  return [...names].sort();
}
export function resolveAlias(ref: string, from: string) {
  if (!ref.startsWith(".")) return ref;
  const stack = from.split("/").slice(0, -1);
  for (const part of ref.split("/")) {
    if (part === "..") {
      if (stack.length <= 1) throw Error("Import escapes src: " + ref);
      stack.pop();
    } else if (part !== ".") stack.push(part);
  }
  return stack.join("/").replace(/^src\//, "@/");
}
export function sourceCandidates(ref: string, from: string) {
  const resolved = resolveAlias(ref, from);
  if (!resolved.startsWith("@/")) return [];
  const base = "src/" + resolved.slice(2);
  if (
    !/^src\/(?:[\w.-]+\/)*[\w.-]+$/.test(base) ||
    base.split("/").some((part) => part === "." || part === "..")
  )
    throw Error("Invalid source path: " + ref);
  const extensions = [".tsx", ".ts", ".jsx", ".js"];
  return /\.[jt]sx?$/.test(base)
    ? [base]
    : [
        ...extensions.map((ext) => base + ext),
        ...extensions.map((ext) => base + "/index" + ext),
      ];
}
export function gather(
  files: Record<string, string>,
  roots: string[],
  origin = "src/blocks/example.tsx",
) {
  const used: Record<string, string> = {};
  function visit(source: string, from: string) {
    for (const ref of references(source)) {
      const candidates = sourceCandidates(ref, from);
      if (!candidates.length) continue;
      const path = candidates.find((k) => Object.hasOwn(files, k));
      if (!path) throw Error("Unknown library import " + ref + " in " + from);
      if (Object.hasOwn(used, path)) continue;
      used[path] = files[path];
      if (/\.[jt]sx?$/.test(path)) visit(files[path], path);
    }
  }
  roots.forEach((s) => visit(s, origin));
  return used;
}
