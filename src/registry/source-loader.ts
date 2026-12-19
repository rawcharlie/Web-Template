import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { REGISTRY_ITEMS } from "@/registry";
import type { LibraryItemMetadata } from "@/types";

const SRC_ROOT = path.resolve(process.cwd(), "src");

async function readRegistrySource(sourcePath: string): Promise<string> {
  const resolved = path.resolve(process.cwd(), sourcePath);
  const relative = path.relative(SRC_ROOT, resolved);

  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error(`Invalid registry source path: ${sourcePath}`);
  }

  return readFile(resolved, "utf8");
}

export async function getRegistrySourceMap(
  items: LibraryItemMetadata[] = REGISTRY_ITEMS
): Promise<Record<string, string>> {
  const entries = await Promise.all(
    items.map(async (item) => {
      try {
        const source = await readRegistrySource(item.sourcePath);
        return [item.id, source] as const;
      } catch {
        return [
          item.id,
          `// Unable to read source file at ${item.sourcePath}`,
        ] as const;
      }
    })
  );

  return Object.fromEntries(entries);
}
