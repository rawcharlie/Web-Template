import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { REGISTRY_ITEMS } from "@/registry";
import type { LibraryItemMetadata } from "@/types";

const SRC_ROOT = path.join(process.cwd(), "src");
const IMPORT_REGEX = /from\s+["']@\/([^"']+)["']/g;

async function readRegistrySource(sourcePath: string): Promise<string> {
  if (!sourcePath.startsWith("src/")) {
    throw new Error(`Invalid registry source path: ${sourcePath}`);
  }

  const relativeToSrc = sourcePath.slice("src/".length);
  const resolved = path.join(SRC_ROOT, relativeToSrc);
  const check = path.relative(SRC_ROOT, resolved);

  if (check.startsWith("..") || path.isAbsolute(check)) {
    throw new Error(`Invalid registry source path: ${sourcePath}`);
  }

  return readFile(resolved, "utf8");
}

async function resolveAliasToSourcePath(
  aliasTarget: string
): Promise<string | null> {
  const candidates = [
    `src/${aliasTarget}.tsx`,
    `src/${aliasTarget}.ts`,
    `src/${aliasTarget}/index.ts`,
    `src/${aliasTarget}/index.tsx`,
  ];

  for (const candidate of candidates) {
    try {
      await readRegistrySource(candidate);
      return candidate;
    } catch {
      // Try next extension candidate.
    }
  }
  return null;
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

export async function getCopyManifestMap(
  items: LibraryItemMetadata[]
): Promise<Record<string, string[]>> {
  const manifests = await Promise.all(
    items.map(async (item) => {
      const visited = new Set<string>([item.sourcePath]);
      const queue = [item.sourcePath];

      while (queue.length > 0) {
        const current = queue.shift();
        if (!current) continue;

        let source = "";
        try {
          source = await readRegistrySource(current);
        } catch {
          continue;
        }

        const matches = Array.from(source.matchAll(IMPORT_REGEX));
        for (const match of matches) {
          const resolved = await resolveAliasToSourcePath(match[1]);
          if (resolved && !visited.has(resolved)) {
            visited.add(resolved);
            queue.push(resolved);
          }
        }
      }

      return [item.id, Array.from(visited).sort()] as const;
    })
  );

  return Object.fromEntries(manifests);
}

export async function getGlobalsCssSource(): Promise<string> {
  return readRegistrySource("src/app/globals.css");
}
