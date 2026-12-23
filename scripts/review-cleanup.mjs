import { lstat, readdir, readFile, unlink } from "node:fs/promises";
import path from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { z } from "zod";

const root = path.resolve(".webcraft-reviews");
const apply = process.argv.includes("--apply");
const watch = process.argv.includes("--watch");
const record = z
  .object({ expires: z.number().int().positive(), html: z.string() })
  .and(
    z.union([
      z.object({ passwordHash: z.string().regex(/^[a-f0-9]{64}$/) }),
      z.object({ password: z.string().uuid() }),
    ]),
  );
async function sweep() {
  const info = await lstat(root).catch((e) => {
    if (e.code !== "ENOENT") throw e;
  });
  if (!info) return;
  if (!info.isDirectory() || info.isSymbolicLink())
    throw Error("Expected a private reviews directory.");
  let count = 0;
  for (const entry of await readdir(root, { withFileTypes: true })) {
    if (
      !entry.isFile() ||
      !entry.name.endsWith(".json") ||
      !z.string().uuid().safeParse(entry.name.slice(0, -5)).success
    )
      continue;
    const file = path.join(root, entry.name);
    try {
      const raw = await readFile(file, "utf8");
      let value;
      try {
        value = JSON.parse(raw);
      } catch {
        continue;
      }
      const parsed = record.safeParse(value);
      if (!parsed.success || parsed.data.expires > Date.now()) continue;
      if (apply) {
        await unlink(file + ".notes").catch((e) => {
          if (e.code !== "ENOENT") throw e;
        });
        await unlink(file);
      }
      count++;
    } catch (e) {
      if (e.code !== "ENOENT") throw e;
    }
  }
  console.log(
    count + " expired reviews " + (apply ? "removed" : "found (dry run)"),
  );
}
do {
  await sweep();
  if (watch) await sleep(3600000);
} while (watch);
