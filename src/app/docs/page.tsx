import type { Metadata } from "next";
import { FolderTree, Rocket } from "lucide-react";
import { Breadcrumbs } from "@/components/showcase/breadcrumbs";
import { CopyButton } from "@/components/showcase/copy-button";
import { StarterDownloadButton } from "@/components/showcase/starter-download-button";
import {
  getGlobalsCssSource,
  getUtilsTsSource,
} from "@/registry/source-loader";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Step-by-step guide to build any production project with WebCraft UI, fixed starter structure ZIP download, and registration workflow.",
};

const FIXED_STRUCTURE = `my-client-project/
├── public/
│   └── images/            # Optimized, licensed client photos & brand assets
├── src/
│   ├── app/
│   │   ├── globals.css    # Semantic design tokens (light & dark)
│   │   ├── layout.tsx     # Fonts, metadata & anti-FOUC theme script
│   │   └── page.tsx       # Assembled homepage
│   ├── components/
│   │   ├── ui/            # Copied UI & animated primitives
│   │   ├── forms/         # Copied form controls
│   │   ├── feedback/      # Alert & Toast
│   │   └── navigation/    # Navbars, sidebar, breadcrumb, pagination, footers
│   ├── sections/          # Hero, about, services, features, pricing, FAQ, contact
│   ├── templates/         # Complete multi-section layouts
│   ├── config/
│   │   └── site.ts        # Client brand name, links, email, phone & address
│   ├── hooks/             # Custom React hooks
│   ├── lib/
│   │   └── utils.ts       # Shared cn() utility
│   └── types/
│       └── index.ts       # Shared TypeScript interfaces
├── package.json
├── tsconfig.json          # Path alias: "@/*": ["./src/*"]
└── README.md`;

const BUILD_STEPS = [
  {
    step: 1,
    title: "Initialize a new Next.js project",
    description:
      "Create a fresh App Router project with TypeScript, ESLint, Tailwind CSS, src/ directory, and the @/* import alias.",
    command: "npx create-next-app@latest my-client-project",
  },
  {
    step: 2,
    title: "Install the shared WebCraft UI dependencies",
    description:
      "Install only the lightweight packages used by WebCraft UI components, icons, and animations.",
    command:
      "cd my-client-project && npm install clsx tailwind-merge lucide-react motion && npm install -D tw-animate-css",
  },
  {
    step: 3,
    title: "Download & drop in the fixed starter structure",
    description:
      "Click Download Starter Structure (.zip) above, extract webcraft-starter/, and copy its folders & starter files into your new project root (overwrite globals.css, layout.tsx, and page.tsx).",
  },
  {
    step: 4,
    title: "Apply the client's brand design tokens",
    description:
      "Open /design-system, test presets (Blue, Emerald, Violet, Amber, Monochrome), copy the override snippet, and paste it into src/app/globals.css. Update client details inside src/config/site.ts.",
  },
  {
    step: 5,
    title: "Copy UI, form, and navigation components",
    description:
      "Browse /components, /forms, and /navigation. On any item, open the Code tab, click Copy source, and paste it into the exact matching path inside src/components/.",
  },
  {
    step: 6,
    title: "Assemble website sections or start from a template",
    description:
      "For fast launches, open /templates and click Files (N) to get the exact checklist of local files required by that template. Copy each listed file and assemble them in src/app/page.tsx (or dedicated sub-routes).",
  },
  {
    step: 7,
    title: "Wire real backend handlers & replace placeholders",
    description:
      "Replace CSS gradient placeholders with licensed images under public/images/ and attach real Server Actions / API routes to onSubmit on ContactSection and NewsletterFooter (plus real payment/auth if needed).",
  },
  {
    step: 8,
    title: "Verify responsiveness, types, lint, and production build",
    description:
      "Test mobile (320–390px), tablet (768px), and desktop layouts in light & dark themes, then run strict validation before deploying to Vercel or your host.",
    command: "npx tsc --noEmit && npm run lint && npm run build",
  },
] as const;

const FOLDER_RULES = [
  { path: "src/components/ui/", role: "17 standalone UI, overlay & animated primitives." },
  { path: "src/components/forms/", role: "6 accessible form controls with ARIA wiring." },
  { path: "src/components/feedback/", role: "Alert & Toast notification components." },
  { path: "src/components/navigation/", role: "11 container-query responsive navbars, sidebar, breadcrumb, pagination & footers." },
  { path: "src/sections/", role: "12 container-query responsive sections across 8 categories." },
  { path: "src/templates/", role: "6 complete multi-section demo website templates." },
  { path: "src/components/showcase/", role: "Dashboard-only UI. Never imported by reusable items." },
  { path: "src/registry/", role: "Metadata catalog (index.ts) & safe server source loader (source-loader.ts)." },
  { path: "src/lib/utils.ts", role: "Shared cn() utility built with clsx and tailwind-merge." },
] as const;

const COMMANDS = [
  { cmd: "npm run dev", desc: "Start the local Next.js development server." },
  { cmd: "npm run build", desc: "Create an optimized production build and prerender routes." },
  { cmd: "npm run lint", desc: "Run ESLint across the repository." },
  { cmd: "npm test", desc: "Run library integrity and boundary tests." },
] as const;

const REGISTER_SNIPPET = `{
  id: "my-component",
  name: "My Component",
  description: "Short summary shown in preview cards and search results.",
  category: "ui",
  tags: ["keyword", "accessible"],
  sourcePath: "src/components/ui/my-component.tsx",
  dependencies: ["clsx", "tailwind-merge"],
  usageExample: "<MyComponent />",
  addedAt: "2026-12-19",
}`;

const INCLUDED_FILES = [
  "webcraft-starter/package.json (all Next.js deps)",
  "webcraft-starter/tsconfig.json",
  "webcraft-starter/next.config.ts",
  "webcraft-starter/eslint.config.mjs",
  "webcraft-starter/.gitignore",
  "webcraft-starter/README.md",
  "webcraft-starter/src/app/globals.css",
  "webcraft-starter/src/app/layout.tsx",
  "webcraft-starter/src/app/page.tsx",
  "webcraft-starter/src/lib/utils.ts",
  "webcraft-starter/src/types/index.ts",
  "webcraft-starter/src/config/site.ts",
  "webcraft-starter/src/components/{ui,forms,feedback,navigation}/README.md",
  "webcraft-starter/src/{sections,templates,hooks}/README.md",
  "webcraft-starter/public/images/README.md",
] as const;

export default async function DocsPage() {
  const [globalsCss, utilsTs] = await Promise.all([
    getGlobalsCssSource(),
    getUtilsTsSource(),
  ]);

  return (
    <div className="flex flex-col gap-10">
      <div className="space-y-4">
        <Breadcrumbs
          items={[{ label: "Overview", href: "/" }, { label: "Documentation" }]}
        />
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Documentation
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            Step-by-step blueprint for building production client websites using
            WebCraft UI, plus a downloadable starter folder structure where you
            can paste copied components straight in.
          </p>
        </div>
      </div>

      <section
        aria-labelledby="starter-structure-heading"
        className="space-y-5 rounded-2xl border border-primary/25 bg-surface-elevated p-6 shadow-sm"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary-muted px-2.5 py-0.5 text-xs font-medium text-primary">
              <FolderTree className="h-3.5 w-3.5" aria-hidden="true" />
              Fixed Client Project Structure
            </div>
            <h2
              id="starter-structure-heading"
              className="text-xl font-semibold tracking-tight text-foreground"
            >
              Download starter folder structure
            </h2>
            <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
              Use this exact layout on every Next.js project so every copied{" "}
              <code className="font-mono text-xs text-foreground">@/</code>{" "}
              import works with zero path changes. Clicking download generates a
              real ZIP containing the live{" "}
              <code className="font-mono text-xs text-foreground">globals.css</code>,{" "}
              <code className="font-mono text-xs text-foreground">utils.ts</code>,
              layout, site config, and ready-to-paste folders.
            </p>
          </div>
          <StarterDownloadButton globalsCss={globalsCss} utilsTs={utilsTs} />
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-foreground">
                Target folder tree
              </span>
              <CopyButton value={FIXED_STRUCTURE} label="Copy tree" />
            </div>
            <pre className="overflow-x-auto rounded-xl border border-border bg-surface p-4 font-mono text-xs leading-6 text-foreground">
              <code>{FIXED_STRUCTURE}</code>
            </pre>
          </div>

          <div className="space-y-2 lg:col-span-5">
            <span className="block text-xs font-medium text-foreground">
              Included in <code className="font-mono">webcraft-starter-structure.zip</code>
            </span>
            <ul className="space-y-2 rounded-xl border border-border bg-surface p-4">
              {INCLUDED_FILES.map((file) => (
                <li
                  key={file}
                  className="truncate font-mono text-xs text-muted-foreground"
                  title={file}
                >
                  {file}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="blueprint-heading" className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Rocket className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2
            id="blueprint-heading"
            className="text-xl font-semibold tracking-tight text-foreground"
          >
            Step-by-step guide to build any project
          </h2>
        </div>

        <ol className="grid gap-4 md:grid-cols-2">
          {BUILD_STEPS.map((entry) => (
            <li
              key={entry.step}
              className="flex flex-col gap-3 rounded-xl border border-border bg-surface-elevated p-5 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-muted font-mono text-xs font-semibold text-primary">
                  {entry.step}
                </span>
                <div className="min-w-0 space-y-1">
                  <h3 className="text-sm font-semibold text-foreground">
                    {entry.title}
                  </h3>
                  <p className="text-sm leading-6 text-muted-foreground">
                    {entry.description}
                  </p>
                </div>
              </div>
              {"command" in entry && entry.command && (
                <div className="mt-auto flex items-center justify-between gap-2 rounded-lg border border-border bg-surface px-3 py-2">
                  <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs text-foreground">
                    {entry.command}
                  </code>
                  <CopyButton value={entry.command} label="Copy" />
                </div>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="architecture-heading" className="space-y-4">
        <h2
          id="architecture-heading"
          className="text-xl font-semibold tracking-tight text-foreground"
        >
          WebCraft UI architecture boundaries
        </h2>
        <div className="overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-sm">
          <ul className="divide-y divide-border">
            {FOLDER_RULES.map((rule) => (
              <li
                key={rule.path}
                className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <code className="shrink-0 font-mono text-sm font-medium text-foreground">
                  {rule.path}
                </code>
                <span className="text-sm text-muted-foreground sm:text-right">
                  {rule.role}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="register-heading"
        className="space-y-4 rounded-2xl border border-border bg-surface-elevated p-6 shadow-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="register-heading"
              className="text-xl font-semibold tracking-tight text-foreground"
            >
              Registering a new component, section, or template
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              The registry is the single source of truth powering search, counts,
              previews, and server-side source loading.
            </p>
          </div>
          <CopyButton value={REGISTER_SNIPPET} label="Copy entry" />
        </div>

        <ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
          <li>
            Add your standalone file under{" "}
            <code className="font-mono text-foreground">src/components/</code>,{" "}
            <code className="font-mono text-foreground">src/sections/</code>, or{" "}
            <code className="font-mono text-foreground">src/templates/</code>.
            Never import dashboard files from{" "}
            <code className="font-mono text-foreground">showcase/</code>.
          </li>
          <li>
            Append a metadata entry to{" "}
            <code className="font-mono text-foreground">REGISTRY_ITEMS</code> in{" "}
            <code className="font-mono text-foreground">src/registry/index.ts</code>.
          </li>
          <li>
            For components and sections, add a live preview case in{" "}
            <code className="font-mono text-foreground">
              src/components/showcase/registry-preview-map.tsx
            </code>
            .
          </li>
          <li>
            For templates, register the preview slug in{" "}
            <code className="font-mono text-foreground">
              src/app/templates/preview/[slug]/page.tsx
            </code>{" "}
            so both iframe Live Preview and Full Preview work automatically.
          </li>
        </ol>

        <pre className="overflow-x-auto rounded-lg border border-border bg-surface p-4 font-mono text-xs leading-6 text-foreground">
          <code>{REGISTER_SNIPPET}</code>
        </pre>
      </section>

      <section aria-labelledby="commands-heading" className="space-y-4">
        <h2
          id="commands-heading"
          className="text-xl font-semibold tracking-tight text-foreground"
        >
          Development commands
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {COMMANDS.map((entry) => (
            <div
              key={entry.cmd}
              className="rounded-xl border border-border bg-surface-elevated p-4 shadow-sm"
            >
              <code className="block rounded-lg bg-muted px-3 py-2 font-mono text-sm text-foreground">
                {entry.cmd}
              </code>
              <p className="mt-2.5 text-sm text-muted-foreground">{entry.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
