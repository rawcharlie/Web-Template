import test from "node:test";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { buildSync } from "esbuild";

test("Hosted reviews protect the preview, collect feedback and remove expired or revoked files", async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "wc-review-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const bundle = buildSync({
    entryPoints: ["src/app/studio/reviews/route.ts"],
    platform: "node",
    format: "cjs",
    bundle: true,
    packages: "external",
    write: false,
  });
  const m = { exports: {} };
  new Function("module", "require", "process", bundle.outputFiles[0].text)(
    m,
    createRequire(import.meta.url),
    {
      cwd: () => dir,
      env: { NODE_ENV: "production", STUDIO_REVIEW_KEY: "test-only" },
    },
  );
  function send(body, admin = false, origin = "https://example.test") {
    return m.exports.POST(
      new Request("https://example.test/studio/reviews", {
        method: "POST",
        headers: {
          origin,
          host: "example.test",
          "content-type": "application/json",
          authorization: admin ? "Bearer test-only" : "",
        },
        body: JSON.stringify(body),
      }),
    );
  }
  const draft = { action: "create", days: 1, html: "<h1>Preview</h1>" };
  assert.equal((await send(draft)).status, 403);
  assert.equal((await send(draft, true, "null")).status, 403);
  const { key, password } = await (await send(draft, true)).json();
  const folder = path.join(dir, ".webcraft-reviews");
  const stored = JSON.parse(
    fs.readFileSync(path.join(folder, key + ".json"), "utf8"),
  );
  assert.equal(stored.password, undefined);
  assert.match(stored.passwordHash, /^[a-f0-9]{64}$/);
  assert.equal((await send({ action: "view", key })).status, 403);
  assert.equal(
    (await send({ action: "view", key, note: "🌿".repeat(17000) })).status,
    413,
  );
  const auth = { key, password };
  assert.equal(
    (await send({ key, action: "view", password: "wrong" })).status,
    403,
  );
  assert.deepEqual(await (await send({ ...auth, action: "view" })).json(), {
    html: draft.html,
  });
  const entry = {
    uid: crypto.randomUUID(),
    note: "Change header",
    done: true,
    date: "",
  };
  assert.equal((await send({ ...auth, action: "comment", entry })).status, 200);
  const { notes } = await (await send({ ...auth, action: "notes" })).json();
  assert.equal(notes[0].note, entry.note);
  assert.equal(notes[0].done, false);
  assert.equal(
    (await send({ ...auth, action: "notes" })).headers.get("cache-control"),
    "no-store",
  );
  fs.truncateSync(path.join(folder, key + ".json.notes"), 1999999);
  assert.equal((await send({ ...auth, action: "comment", entry })).status, 413);
  assert.equal((await send({ ...auth, action: "revoke" })).status, 403);
  assert.equal((await send({ ...auth, action: "revoke" }, true)).status, 410);
  assert.equal((await send({ ...auth, action: "view" })).status, 404);
  assert.deepEqual(fs.readdirSync(folder), []);
  const expired = await (await send(draft, true)).json();
  fs.writeFileSync(
    path.join(folder, expired.key + ".json"),
    JSON.stringify({ ...expired, expires: 1 }),
  );
  assert.equal((await send({ ...expired, action: "view" })).status, 410);
  assert.deepEqual(fs.readdirSync(folder), []);
  const legacy = { ...auth, expires: Date.now() + 3600000, html: "legacy" };
  fs.writeFileSync(path.join(folder, key + ".json"), JSON.stringify(legacy));
  assert.equal((await send({ ...auth, action: "view" })).status, 200);
  const oldFile = path.join(folder, expired.key + ".json");
  fs.writeFileSync(oldFile, JSON.stringify({ ...stored, expires: 1 }));
  fs.writeFileSync(oldFile + ".notes", "feedback");
  fs.writeFileSync(path.join(folder, "unrelated.json"), "{}");
  const cleanup = (...args) =>
    execFileSync(
      process.execPath,
      [path.resolve("scripts/review-cleanup.mjs"), ...args],
      { cwd: dir },
    );
  cleanup();
  assert.equal(fs.existsSync(oldFile), true);
  cleanup("--apply");
  assert.deepEqual(
    fs.readdirSync(folder).sort(),
    [key + ".json", "unrelated.json"].sort(),
  );
  for (let i = 0; i < 18; i++)
    assert.equal((await send(draft, true)).status, 200);
  assert.equal((await send(draft, true)).status, 429);
});

test("Screenshot suggestions require configuration and pass image separately to the selected provider", async () => {
  const m = { exports: {} },
    env = { NODE_ENV: "development" };
  const bundle = buildSync({
    entryPoints: ["src/app/studio/suggest/route.ts"],
    platform: "node",
    format: "cjs",
    bundle: true,
    packages: "external",
    write: false,
  });
  let sent,
    calls = 0;
  new Function(
    "module",
    "require",
    "process",
    "fetch",
    bundle.outputFiles[0].text,
  )(m, createRequire(import.meta.url), { env }, async (url, opts) => {
    sent = JSON.parse(opts.body);
    calls++;
    assert.equal(opts.headers.Authorization, "Bearer provider-key");
    return Response.json({
      choices: [
        { message: { content: "export default function Demo(){return null}" } },
      ],
    });
  });
  function ask(
    image,
    authorization = "",
    origin = "https://example.test",
    source = "example",
  ) {
    return m.exports.POST(
      new Request("https://example.test/studio/suggest", {
        method: "POST",
        headers: { origin, authorization, "Content-Type": "application/json" },
        body: JSON.stringify({
          source,
          instruction: "change",
          context: "Demo",
          image,
        }),
      }),
    );
  }
  assert.equal((await ask()).status, 503);
  Object.assign(env, {
    STUDIO_CHAT_URL: "https://example.test/mock",
    STUDIO_CHAT_MODEL: "demo",
    STUDIO_CHAT_KEY: "provider-key",
    STUDIO_CHAT_ACCESS_KEY: "studio-key",
    NODE_ENV: "production",
  });
  const auth = "Bearer studio-key";
  assert.equal((await ask(undefined, auth)).status, 403);
  env.STUDIO_ENABLE_CHAT = "true";
  assert.equal((await ask()).status, 403);
  assert.equal((await ask(undefined, "Bearer provider-key")).status, 403);
  assert.equal((await ask(undefined, auth, "https://other.test")).status, 403);
  assert.equal(
    (await ask(undefined, auth, undefined, "x".repeat(3200001))).status,
    413,
  );
  assert.equal((await ask("https://example.test/image", auth)).status, 400);
  assert.equal(calls, 0);
  const data = "data:image/png;base64,AA==";
  assert.equal((await ask(data, auth)).status, 200);
  const content = sent.messages[1].content;
  assert.equal(content[1].image_url.url, data);
  assert.equal(JSON.parse(content[0].text).image, undefined);
  for (let i = 0; i < 9; i++) assert.equal((await ask(data, auth)).status, 200);
  const limited = await ask(data, auth);
  assert.equal(limited.status, 429);
  assert.ok(+limited.headers.get("retry-after") > 0);
  assert.equal(calls, 10);
});
