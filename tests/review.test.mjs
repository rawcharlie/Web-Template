import test from "node:test";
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
  assert.equal((await send({ ...auth, action: "revoke" })).status, 403);
  assert.equal((await send({ ...auth, action: "revoke" }, true)).status, 410);
  assert.equal((await send({ ...auth, action: "view" })).status, 404);
  const folder = path.join(dir, ".webcraft-reviews");
  assert.deepEqual(fs.readdirSync(folder), []);
  const expired = await (await send(draft, true)).json();
  fs.writeFileSync(
    path.join(folder, expired.key + ".json"),
    JSON.stringify({ ...expired, expires: 1 }),
  );
  assert.equal((await send({ ...expired, action: "view" })).status, 410);
  assert.deepEqual(fs.readdirSync(folder), []);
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
  let sent;
  new Function(
    "module",
    "require",
    "process",
    "fetch",
    bundle.outputFiles[0].text,
  )(m, createRequire(import.meta.url), { env }, async (url, opts) => {
    sent = JSON.parse(opts.body);
    return Response.json({
      choices: [
        { message: { content: "export default function Demo(){return null}" } },
      ],
    });
  });
  function ask(image) {
    return m.exports.POST(
      new Request("https://example.test/studio/suggest", {
        method: "POST",
        headers: { origin: "https://example.test" },
        body: JSON.stringify({
          source: "example",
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
  });
  assert.equal((await ask("https://example.test/image")).status, 400);
  const data = "data:image/png;base64,AA==";
  assert.equal((await ask(data)).status, 200);
  const content = sent.messages[1].content;
  assert.equal(content[1].image_url.url, data);
  assert.equal(JSON.parse(content[0].text).image, undefined);
});
