"use client";

import { useEffect, useState } from "react";
import { Check, Download, FolderTree, Sparkles } from "lucide-react";
import { CopyButton } from "@/components/showcase/copy-button";
import {
  buildNextProjectScaffold,
  formatSetupStepsMarkdown,
} from "@/lib/project-scaffold";
import {
  RADIUS_PRESETS,
  THEME_PRESETS,
  bakeThemeIntoGlobalsCss,
  buildPresetFromHex,
  normalizeHex,
  type RadiusPreset,
  type ThemePreset,
} from "@/lib/theme-presets";
import { cn } from "@/lib/utils";
import { createZipBlob, type ZipFileEntry } from "@/lib/zip";

export interface ProjectKitOption {
  id: string;
  name: string;
  description: string;
  entryComponent?: string;
  entryImportPath?: string;
  setupSteps?: string[];
  dependencies: string[];
  bundleFiles: ZipFileEntry[];
}

interface ProjectKitBuilderProps {
  projects: ProjectKitOption[];
  globalsCss: string;
  utilsTs: string;
}

function buildLayoutSource(projectName: string): string {
  return `import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "${projectName}",
    template: "%s | ${projectName}",
  },
  description: "Built with WebCraft UI design tokens and reusable components.",
};

const themeInitScript = \`
(function () {
  try {
    var stored = window.localStorage.getItem("theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var isDark = stored === "dark" || (stored !== "light" && prefersDark);
    document.documentElement.classList.toggle("dark", isDark);
  } catch (e) {}
})();
\`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={\`\${geistSans.variable} \${geistMono.variable} h-full antialiased\`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
`;
}

function buildPageSource(project: ProjectKitOption): string {
  if (project.entryComponent && project.entryImportPath) {
    return `import { ${project.entryComponent} } from "${project.entryImportPath}";

export default function HomePage() {
  return <${project.entryComponent} />;
}
`;
  }

  return `export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">
        Project Ready
      </h1>
      <p className="max-w-lg text-base text-muted-foreground">
        Your chosen design tokens are baked into src/app/globals.css. Paste
        components, sections, or templates from WebCraft UI into src/.
      </p>
    </main>
  );
}
`;
}

function buildSiteConfig(project: ProjectKitOption): string {
  return `export const siteConfig = {
  name: "${project.name}",
  description: "${project.description.replace(/"/g, '\\"')}",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  email: "hello@example.com",
  phone: "+1 (555) 000-0000",
  address: "123 Main Street, City",
} as const;
`;
}

function buildAiPrompt(
  project: ProjectKitOption,
  theme: ThemePreset,
  radius: RadiusPreset,
  fileList: string[]
): string {
  return `# Customize ${project.name} (WebCraft UI Kit)

## Role
Act as a senior Next.js, TypeScript, and UI/UX engineer.

## Selected Kit Configuration
- **Project:** ${project.name} (\`${project.id}\`)
- **Description:** ${project.description}
- **Brand Color Theme:** ${theme.name} — Light primary \`${theme.light.primary}\` / Dark primary \`${theme.dark.primary}\`
- **Corner Style:** ${radius.name} (\`--radius-lg: ${radius.tokens.lg}\`)
- **Stack:** Next.js App Router, React 19, TypeScript (\`strict: true\`), Tailwind CSS v4, \`motion\`, \`tw-animate-css\`, \`lucide-react\`
- **Included Files (${fileList.length}):**
${fileList.map((file) => `  - \`${file}\``).join("\n")}

## Client Details (Fill In)
- **Business / Brand Name:** [Client Name]
- **Target Audience & Tone:** [e.g., Calm & trustworthy / Modern & bold]
- **Services / Offerings:** [List 3–6 items]
- **Contact Info:** [Email, phone, address, hours]
- **Domain URL:** [https://client-domain.com]

## Implementation Rules
1. Keep the exact \`src/\` folder architecture and \`@/*\` import alias.
2. Style using semantic tokens in \`src/app/globals.css\` — never hardcode light/dark hex values in components.
3. Preserve \`@container\` responsive layouts across navbars, footers, and sections so mobile (\`320px–390px\`), tablet (\`768px\`), and desktop (\`1280px+\`) never overlap.
4. Keep \`"use client"\` minimal and respect \`prefers-reduced-motion\`.
5. Search \`src/\` for \`TODO (Step\` comments and wire every form, auth, or checkout handler to \`src/app/api/contact/route.ts\` or your backend API (e.g., Spring Boot via \`NEXT_PUBLIC_API_BASE_URL\`).
6. Update \`NEXT_PUBLIC_SITE_URL\` for \`src/app/sitemap.ts\` and \`src/app/robots.ts\`.${
    project.setupSteps && project.setupSteps.length > 0
      ? `\n\n## Template Backend Checklist\n${project.setupSteps
          .map((step, index) => `${index + 1}. ${step}`)
          .join("\n")}`
      : ""
  }

## Verify Before Finishing
\`\`\`bash
npm install
npx tsc --noEmit
npm run lint
npm run build
\`\`\`
`;
}

function applyLivePreviewTokens(preset: ThemePreset, radius: RadiusPreset) {
  const root = document.documentElement;
  if (preset.id === "blue") {
    root.style.removeProperty("--primary");
    root.style.removeProperty("--primary-hover");
    root.style.removeProperty("--primary-muted");
    root.style.removeProperty("--ring");
  } else {
    const isDark = root.classList.contains("dark");
    const tokens = isDark ? preset.dark : preset.light;
    root.style.setProperty("--primary", tokens.primary);
    root.style.setProperty("--primary-hover", tokens.hover);
    root.style.setProperty("--primary-muted", tokens.muted);
    root.style.setProperty("--ring", tokens.ring);
  }

  if (radius.id === "default") {
    root.style.removeProperty("--radius-sm");
    root.style.removeProperty("--radius-md");
    root.style.removeProperty("--radius-lg");
    root.style.removeProperty("--radius-xl");
  } else {
    root.style.setProperty("--radius-sm", radius.tokens.sm);
    root.style.setProperty("--radius-md", radius.tokens.md);
    root.style.setProperty("--radius-lg", radius.tokens.lg);
    root.style.setProperty("--radius-xl", radius.tokens.xl);
  }
}

export function ProjectKitBuilder({
  projects,
  globalsCss,
  utilsTs,
}: ProjectKitBuilderProps) {
  const [projectId, setProjectId] = useState(projects[0]?.id ?? "blank-starter");
  const [themeId, setThemeId] = useState("blue");
  const [customHexInput, setCustomHexInput] = useState("#0f766e");
  const [radiusId, setRadiusId] = useState<RadiusPreset["id"]>("default");
  const [showFiles, setShowFiles] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const selectedProject =
    projects.find((entry) => entry.id === projectId) ?? projects[0];
  const customPreset = buildPresetFromHex(customHexInput);
  const selectedTheme =
    themeId === "custom" && customPreset
      ? customPreset
      : (THEME_PRESETS.find((entry) => entry.id === themeId) ?? THEME_PRESETS[0]);
  const selectedRadius =
    RADIUS_PRESETS.find((entry) => entry.id === radiusId) ?? RADIUS_PRESETS[1];
  const validCustomHex = normalizeHex(customHexInput);

  useEffect(() => {
    applyLivePreviewTokens(selectedTheme, selectedRadius);

    const observer = new MutationObserver(() => {
      applyLivePreviewTokens(selectedTheme, selectedRadius);
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, [selectedTheme, selectedRadius]);

  const installCommand = "npm install && npm run dev";

  const buildArchiveFiles = (): ZipFileEntry[] => {
    const folderName = `webcraft-${selectedProject.id}-${selectedTheme.id}`;
    const bakedCss = bakeThemeIntoGlobalsCss(
      globalsCss,
      selectedTheme,
      selectedRadius
    );

    const filesMap = new Map<string, string>();
    const put = (relPath: string, content: string) => {
      filesMap.set(relPath.replace(/^\/+/, ""), content);
    };

    for (const scaffoldEntry of buildNextProjectScaffold(
      folderName,
      `${selectedProject.id}-${selectedTheme.id}`,
      selectedProject.dependencies
    )) {
      put(scaffoldEntry.path.replace(/^[^/]+\//, ""), scaffoldEntry.content);
    }

    put(
      "README.md",
      `# ${selectedProject.name} (${selectedTheme.name} · ${selectedRadius.name} corners)\n\nComplete runnable Next.js project generated by WebCraft UI Project Kit Builder.\nAll required dependencies, SEO routes (\`sitemap.ts\`, \`robots.ts\`), and a contact API starter (\`src/app/api/contact/route.ts\`) are pre-configured.\n\n## Quick Start\n\n\`\`\`bash\nnpm install\nnpm run dev\n\`\`\`\n${formatSetupStepsMarkdown(selectedProject.setupSteps)}\nYour selected theme (**${selectedTheme.name}**) and radius (**${selectedRadius.name}**) are already baked into \`src/app/globals.css\`. See \`AI_PROMPT.md\` for a ready-to-paste customization prompt.\n`
    );
    put("src/app/globals.css", bakedCss);
    put("src/app/layout.tsx", buildLayoutSource(selectedProject.name));
    put("src/app/page.tsx", buildPageSource(selectedProject));
    put("src/config/site.ts", buildSiteConfig(selectedProject));
    put("src/lib/utils.ts", utilsTs);
    put(
      "src/types/index.ts",
      `export interface NavLink {\n  label: string;\n  href: string;\n  active?: boolean;\n}\n`
    );
    put(
      "public/images/README.md",
      "Place licensed client photos and brand assets here.\n"
    );

    if (selectedProject.id === "blank-starter") {
      put("src/components/ui/README.md", "Paste UI primitives here.\n");
      put("src/components/forms/README.md", "Paste form controls here.\n");
      put("src/components/feedback/README.md", "Paste Alert & Toast here.\n");
      put(
        "src/components/navigation/README.md",
        "Paste navbars & footers here.\n"
      );
      put("src/sections/README.md", "Paste website sections here.\n");
      put("src/templates/README.md", "Paste full templates here.\n");
    } else {
      for (const entry of selectedProject.bundleFiles) {
        const stripped = entry.path.replace(/^[^/]+\//, "");
        if (stripped === "README.md" || stripped === "src/app/globals.css") {
          continue;
        }
        put(stripped, entry.content);
      }
    }

    const sortedPaths = Array.from(filesMap.keys())
      .concat("AI_PROMPT.md")
      .sort((a, b) => a.localeCompare(b));
    put(
      "AI_PROMPT.md",
      buildAiPrompt(selectedProject, selectedTheme, selectedRadius, sortedPaths)
    );

    return Array.from(filesMap.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([relPath, content]) => ({
        path: `${folderName}/${relPath}`,
        content,
      }));
  };

  const archivePreviewFiles = buildArchiveFiles();
  const previewFileList = archivePreviewFiles.map((file) =>
    file.path.replace(/^[^/]+\//, "")
  );
  const aiPromptText = buildAiPrompt(
    selectedProject,
    selectedTheme,
    selectedRadius,
    previewFileList
  );

  const handleDownload = () => {
    const blob = createZipBlob(archivePreviewFiles);
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `webcraft-${selectedProject.id}-${selectedTheme.id}.zip`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <section
      aria-labelledby="kit-builder-heading"
      className="space-y-6 rounded-2xl border border-primary/30 bg-surface-elevated p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary-muted px-2.5 py-0.5 text-xs font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Project Kit Builder
          </div>
          <h2
            id="kit-builder-heading"
            className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
          >
            Select a project &amp; download a pre-themed folder
          </h2>
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            Pick your project type, preset or custom brand hex color, and corner
            style. Your downloaded{" "}
            <code className="font-mono text-xs text-foreground">.zip</code>{" "}
            ships with those exact tokens baked into{" "}
            <code className="font-mono text-xs text-foreground">globals.css</code>,
            SEO routes, a contact API starter, and{" "}
            <code className="font-mono text-xs text-foreground">AI_PROMPT.md</code>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <CopyButton
            value={aiPromptText}
            label="Copy AI Prompt"
            copiedLabel="Prompt copied"
            className="h-11 px-4 text-sm"
          />
          <button
            type="button"
            onClick={handleDownload}
            aria-live="polite"
            className={cn(
              "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg px-5 text-sm font-medium shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              downloaded
                ? "bg-success text-success-foreground"
                : "bg-primary text-primary-foreground hover:bg-primary-hover"
            )}
          >
            {downloaded ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Kit Downloaded!</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Project Folder (.zip)</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          1. Choose project
        </p>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => {
            const active = project.id === selectedProject.id;
            return (
              <button
                key={project.id}
                type="button"
                aria-pressed={active}
                onClick={() => setProjectId(project.id)}
                className={cn(
                  "flex flex-col items-start gap-1 rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "border-primary bg-primary-muted/60 shadow-sm"
                    : "border-border bg-surface hover:bg-muted/70"
                )}
              >
                <span className="flex w-full items-center justify-between gap-2 text-sm font-semibold text-foreground">
                  <span className="truncate">{project.name}</span>
                  {active && (
                    <Check
                      className="h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                  )}
                </span>
                <span className="line-clamp-2 text-xs leading-5 text-muted-foreground">
                  {project.description}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            2. Choose brand color theme (or custom hex)
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {THEME_PRESETS.map((preset) => {
              const active = themeId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setThemeId(preset.id)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "border-primary bg-primary-muted text-primary"
                      : "border-border bg-surface text-foreground hover:bg-muted"
                  )}
                >
                  <span
                    className="h-3 w-3 rounded-full border border-black/10"
                    style={{ backgroundColor: preset.swatch }}
                    aria-hidden="true"
                  />
                  <span>{preset.name}</span>
                </button>
              );
            })}

            <div
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-2.5 py-1 transition-colors",
                themeId === "custom"
                  ? "border-primary bg-primary-muted"
                  : "border-border bg-surface"
              )}
            >
              <input
                type="color"
                aria-label="Pick custom brand color"
                value={validCustomHex ?? "#0f766e"}
                onChange={(event) => {
                  setCustomHexInput(event.target.value);
                  setThemeId("custom");
                }}
                className="h-5 w-5 cursor-pointer rounded-full border-0 bg-transparent p-0"
              />
              <input
                type="text"
                aria-label="Custom brand hex code"
                value={customHexInput}
                onFocus={() => setThemeId("custom")}
                onChange={(event) => {
                  setCustomHexInput(event.target.value);
                  setThemeId("custom");
                }}
                placeholder="#0f766e"
                className="w-20 bg-transparent font-mono text-xs text-foreground focus:outline-none"
              />
            </div>
          </div>
          {themeId === "custom" && !validCustomHex && (
            <p role="alert" className="text-xs text-destructive">
              Enter a valid hex color (e.g. #0f766e).
            </p>
          )}
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            3. Choose corner style
          </p>
          <div className="grid grid-cols-3 gap-2">
            {RADIUS_PRESETS.map((preset) => {
              const active = preset.id === selectedRadius.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setRadiusId(preset.id)}
                  className={cn(
                    "flex flex-col items-start rounded-lg border px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "border-primary bg-primary-muted text-primary"
                      : "border-border bg-surface text-foreground hover:bg-muted"
                  )}
                >
                  <span className="text-xs font-semibold">{preset.name}</span>
                  <span className="truncate text-[11px] text-muted-foreground">
                    {preset.tokens.lg}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="space-y-3 rounded-xl border border-border bg-surface p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">
              {previewFileList.length} files
            </span>
            <span>·</span>
            <span>
              Theme: <strong className="text-foreground">{selectedTheme.name}</strong>
            </span>
            <span>·</span>
            <span>
              Corners: <strong className="text-foreground">{selectedRadius.name}</strong>
            </span>
          </div>
          <button
            type="button"
            aria-expanded={showFiles}
            onClick={() => setShowFiles((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface-elevated px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted"
          >
            <FolderTree className="h-3.5 w-3.5" aria-hidden="true" />
            {showFiles ? "Hide files" : "Preview included files"}
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-surface-elevated px-3 py-2">
          <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs text-foreground">
            {installCommand}
          </code>
          <CopyButton value={installCommand} label="Copy install" />
        </div>

        {showFiles && (
          <ul className="grid max-h-60 gap-1.5 overflow-y-auto rounded-lg border border-border bg-surface-elevated p-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {previewFileList.map((file) => (
              <li
                key={file}
                className="truncate font-mono text-xs text-muted-foreground"
                title={file}
              >
                {file}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
