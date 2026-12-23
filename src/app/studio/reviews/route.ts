import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile, unlink, stat } from "node:fs/promises";
import {
  trustedOrigin,
  authorized,
  digest,
  budget,
  readJson,
  jsonRequest,
  error as reply,
} from "../guard";
import path from "node:path";
import { z } from "zod";
const root = path.resolve(process.cwd(), ".webcraft-reviews");
const id = z.string().uuid();
const reads = budget(120, 60000);
const creates = budget(20, 3600000);
const comments = budget(30, 60000);
const noStore = { headers: { "Cache-Control": "no-store" } };
const pending = new Map<string, Promise<Response>>();
const note = z.object({
  uid: id,
  note: z.string().trim().min(1).max(3000),
  date: z.string().max(60),
  done: z.boolean(),
});
export async function POST(req: Request) {
  if (!trustedOrigin(req)) return reply("Invalid origin", 403);
  if (!jsonRequest(req)) return reply("Expected JSON.", 415);
  const admin = authorized(req, process.env.STUDIO_REVIEW_KEY);
  if (!admin) {
    const limited = reads();
    if (limited) return limited;
  }
  const data = await readJson(req, admin ? 10000000 : 64000);
  if (data instanceof Response) return data;
  if (data.action === "create") {
    if (!admin)
      return reply(
        "Enter the server review key to create a hosted review.",
        403,
      );
    const parsed = z
      .object({
        html: z.string().max(9000000),
        days: z.number().int().min(1).max(30),
      })
      .safeParse(data);
    if (!parsed.success) return reply("Check preview size and expiry.", 400);
    const limited = creates();
    if (limited) return limited;
    const key = randomUUID(),
      password = randomUUID(),
      expires = Date.now() + parsed.data.days * 86400000;
    await mkdir(root, { recursive: true, mode: 0o700 });
    await writeFile(
      path.join(root, key + ".json"),
      JSON.stringify({
        passwordHash: digest(password),
        expires,
        html: parsed.data.html,
      }),
      { flag: "wx", mode: 0o600 },
    );
    return Response.json({ key, password, expires }, noStore);
  }
  if (data.action === "revoke" && !admin)
    return reply("Review key required", 403);
  const parsedKey = id.safeParse(data.key);
  if (!parsedKey.success) return reply("Invalid review", 400);
  const file = path.join(root, parsedKey.data.toLowerCase() + ".json");
  // Keep the size check, feedback append and revocation ordered per review.
  const previous = pending.get(file);
  const work = (previous ?? Promise.resolve()).then(
    () => handle(file, data),
    () => handle(file, data),
  );
  pending.set(file, work);
  try {
    return await work;
  } finally {
    if (pending.get(file) === work) pending.delete(file);
  }
}
async function handle(file: string, data: Record<string, unknown>) {
  const record = await readFile(file, "utf8")
    .then((s) => JSON.parse(s))
    .catch(() => null);
  if (!record) return reply("Review unavailable", 404);
  if (!Number.isFinite(record.expires)) return reply("Review unavailable", 404);
  if (record.expires <= Date.now() || data.action === "revoke") {
    await unlink(file).catch((err) => {
      if (err.code !== "ENOENT") throw err;
    });
    await unlink(file + ".notes").catch((err) => {
      if (err.code !== "ENOENT") throw err;
    });
    return reply("Review expired or revoked", 410);
  }
  if (
    typeof data.password !== "string" ||
    !(typeof record.passwordHash === "string"
      ? digest(data.password) === record.passwordHash
      : typeof record.password === "string" &&
        data.password === record.password)
  )
    return reply("Invalid passcode", 403);
  if (data.action === "view")
    return Response.json(
      { html: record.html },
      { headers: { "Cache-Control": "no-store" } },
    );
  const size = await stat(file + ".notes")
    .then((info) => info.size)
    .catch((err) => {
      if (err.code === "ENOENT") return 0;
      throw err;
    });
  if (size > 2000000) return reply("Feedback storage limit reached.", 413);
  if (data.action === "notes")
    return Response.json(
      {
        notes: await readFile(file + ".notes", "utf8")
          .then((s) =>
            s
              .trim()
              .split("\n")
              .filter(Boolean)
              .map((x) => JSON.parse(x)),
          )
          .catch(() => []),
      },
      noStore,
    );
  const parsed = note.safeParse(data.entry);
  if (data.action !== "comment" || !parsed.success)
    return reply("Invalid comment", 400);
  const limited = comments();
  if (limited) return limited;
  const line =
    JSON.stringify({
      ...parsed.data,
      done: false,
      date: new Date().toISOString(),
    }) + "\n";
  if (size + Buffer.byteLength(line) > 2000000)
    return reply("Feedback storage limit reached.", 413);
  await writeFile(file + ".notes", line, { flag: "a", mode: 0o600 });
  return Response.json({ ok: true });
}
