import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import {
  buildNextProjectScaffold,
  formatSetupStepsMarkdown,
} from "@/lib/project-scaffold";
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

export async function getUtilsTsSource(): Promise<string> {
  return readRegistrySource("src/lib/utils.ts");
}

export const TEMPLATE_ENTRY_MAP: Record<
  string,
  { component: string; importPath: string }
> = {
  "cinematic-portfolio": { component: "CinematicPortfolio", importPath: "@/templates/interactive/cinematic-portfolio" },
  "bento-portfolio": { component: "BentoPortfolio", importPath: "@/templates/interactive/bento-portfolio" },
  "creative-agency": { component: "CreativeAgency", importPath: "@/templates/interactive/creative-agency" },
  "horizontal-portfolio": { component: "HorizontalPortfolio", importPath: "@/templates/interactive/horizontal-portfolio" },
  "product-showcase": { component: "ProductShowcase", importPath: "@/templates/interactive/product-showcase" },
  "motion-portfolio": { component: "MotionPortfolio", importPath: "@/templates/portfolio/motion-portfolio" },
  "ai-saas-launch": { component: "AiSaasLaunch", importPath: "@/templates/interactive/ai-saas-launch" },
  "interactive-studio-showcase": { component: "InteractiveStudioShowcase", importPath: "@/templates/interactive/interactive-studio-showcase" },
};

export async function getTemplateBundleMap(
  items: LibraryItemMetadata[],
  manifestMap: Record<string, string[]>
): Promise<Record<string, Array<{ path: string; content: string }>>> {
  const globalsCss = await getGlobalsCssSource();

  const entries = await Promise.all(
    items.map(async (item) => {
      const files = manifestMap[item.id] ?? [item.sourcePath];
      const prefix = `webcraft-${item.id}`;
      const entry = TEMPLATE_ENTRY_MAP[item.id];
      if (!entry) throw new Error("Missing template entry for " + item.id);
      const bundled: Array<{ path: string; content: string }> = [
        ...buildNextProjectScaffold(prefix, item.id, item.dependencies),
        {
          path: `${prefix}/src/app/layout.tsx`,
          content: `import type { ReactNode } from "react";
import "./globals.css";

export const metadata = { title: ${JSON.stringify(item.name)} };

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
`,
        },
        {
          path: `${prefix}/src/app/page.tsx`,
          content: `import { ${entry.component} } from "${entry.importPath}";

export default function HomePage() {
  return <${entry.component} />;
}
`,
        },
        {
          path: `${prefix}/README.md`,
          content: `# ${item.name}\n\n${item.description}\n\n## Quick Start\n\nAll Next.js, Tailwind CSS, and component dependencies are pre-configured in \`package.json\`.\n\n\`\`\`bash\nnpm install\nnpm run dev\n\`\`\`\n${formatSetupStepsMarkdown(item.setupSteps)}\n## Usage\n\n\`\`\`tsx\n${item.usageExample}\n\`\`\`\n`,
        },
        {
          path: `${prefix}/src/app/globals.css`,
          content: globalsCss,
        },
      ];

      for (const filePath of files) {
        try {
          const content = await readRegistrySource(filePath);
          bundled.push({ path: `${prefix}/${filePath}`, content });
        } catch {
          // Skip unreadable files safely.
        }
      }

      return [item.id, bundled] as const;
    })
  );

  return Object.fromEntries(entries);
}
