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
      'export * from "./src/studio/model";export * from "./src/studio/generate"',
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
