import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile, unlink } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
const root = path.resolve(process.cwd(), ".webcraft-reviews");
const id = z.string().uuid();
const reply = (text: string, status: number) =>
  Response.json({ error: text }, { status });
const note = z.object({
  uid: id,
  note: z.string().trim().min(1).max(3000),
  date: z.string().max(60),
  done: z.boolean(),
});
export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (
    !origin ||
    !URL.canParse(origin) ||
    !/^https?:\/\//.test(origin) ||
    new URL(origin).host !== req.headers.get("host") ||
    !req.headers.get("content-type")?.includes("application/json")
  )
    return reply("Invalid origin", 403);
  const local =
    process.env.NODE_ENV === "development" &&
    ["127.0.0.1", "localhost"].includes(new URL(origin).hostname);
  const admin =
    local ||
    (!!process.env.STUDIO_REVIEW_KEY &&
      req.headers.get("authorization") ===
        "Bearer " + process.env.STUDIO_REVIEW_KEY);
  if (Number(req.headers.get("content-length")) > 10000000)
    return reply("Preview is too large", 413);
  const data = await req.json().catch(() => null);
  if (!data) return reply("Invalid request", 400);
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
    const key = randomUUID(),
      password = randomUUID(),
      expires = Date.now() + parsed.data.days * 86400000;
    await mkdir(root, { recursive: true, mode: 0o700 });
    await writeFile(
      path.join(root, key + ".json"),
      JSON.stringify({ password, expires, html: parsed.data.html }),
      { flag: "wx", mode: 0o600 },
    );
    return Response.json({ key, password, expires });
  }
  if (!id.safeParse(data.key).success) return reply("Invalid review", 400);
  const file = path.join(root, data.key + ".json");
  const record = await readFile(file, "utf8")
    .then((s) => JSON.parse(s))
    .catch(() => null);
  if (!record) return reply("Review unavailable", 404);
  if (record.expires < Date.now() || (data.action === "revoke" && admin)) {
    await unlink(file);
    await unlink(file + ".notes").catch((err) => {
      if (err.code !== "ENOENT") throw err;
    });
    return reply("Review expired or revoked", 410);
  }
  if (data.action === "revoke") return reply("Review key required", 403);
  if (data.password !== record.password) return reply("Invalid passcode", 403);
  if (data.action === "view")
    return Response.json(
      { html: record.html },
      { headers: { "Cache-Control": "no-store" } },
    );
  if (data.action === "notes")
    return Response.json({
      notes: await readFile(file + ".notes", "utf8")
        .then((s) =>
          s
            .trim()
            .split("\n")
            .map((x) => JSON.parse(x)),
        )
        .catch(() => []),
    });
  const parsed = note.safeParse(data.entry);
  if (data.action !== "comment" || !parsed.success)
    return reply("Invalid comment", 400);
  await writeFile(
    file + ".notes",
    JSON.stringify({
      ...parsed.data,
      done: false,
      date: new Date().toISOString(),
    }) + "\n",
    { flag: "a", mode: 0o600 },
  );
  return Response.json({ ok: true });
}
