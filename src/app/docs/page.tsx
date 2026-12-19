import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/showcase/breadcrumbs";
import { CopyButton } from "@/components/showcase/copy-button";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Architecture rules, registration guides, setup commands, and customization workflow for WebCraft UI.",
};

const FOLDER_RULES = [
  { path: "src/components/ui/", role: "12 standalone UI primitives & overlays." },
  { path: "src/components/forms/", role: "6 accessible form controls with ARIA wiring." },
  { path: "src/components/feedback/", role: "Alert & Toast notification components." },
  { path: "src/components/navigation/", role: "11 configurable navbars, sidebar, breadcrumb, pagination & footers." },
  { path: "src/sections/", role: "12 reusable website sections across 8 categories." },
  { path: "src/templates/", role: "6 complete multi-section demo website templates." },
  { path: "src/components/showcase/", role: "Dashboard-only UI. Never imported by reusable items." },
  { path: "src/registry/", role: "Metadata catalog (index.ts) & safe server source loader (source-loader.ts)." },
  { path: "src/lib/utils.ts", role: "Shared cn() utility built with clsx and tailwind-merge." },
] as const;

const COMMANDS = [
  { cmd: "npm run dev", desc: "Start the local Next.js development server." },
  { cmd: "npm run build", desc: "Create an optimized production build and prerender routes." },
  { cmd: "npm run lint", desc: "Run ESLint across the repository." },
  { cmd: "npx tsc --noEmit", desc: "Run strict TypeScript type checking." },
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

export default function DocsPage() {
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
            Architecture boundaries, registration guides, and commands for
            extending WebCraft UI independently.
          </p>
        </div>
      </div>

      <section aria-labelledby="architecture-heading" className="space-y-4">
        <h2
          id="architecture-heading"
          className="text-xl font-semibold tracking-tight text-foreground"
        >
          Architecture boundaries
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

      <section aria-labelledby="register-heading" className="space-y-4 rounded-2xl border border-border bg-surface-elevated p-6 shadow-sm">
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

      <section aria-labelledby="copy-guide-heading" className="space-y-3 rounded-2xl border border-border bg-surface-elevated p-6 shadow-sm">
        <h2
          id="copy-guide-heading"
          className="text-xl font-semibold tracking-tight text-foreground"
        >
          Copying a component into another project
        </h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
          <li>
            Install <code className="font-mono text-foreground">clsx</code>,{" "}
            <code className="font-mono text-foreground">tailwind-merge</code>,
            and <code className="font-mono text-foreground">lucide-react</code>{" "}
            (only if the card lists it).
          </li>
          <li>
            Copy <code className="font-mono text-foreground">src/lib/utils.ts</code>{" "}
            and the semantic tokens from{" "}
            <code className="font-mono text-foreground">src/app/globals.css</code>.
          </li>
          <li>
            Open the item&apos;s <strong>Code</strong> tab, click{" "}
            <strong>Copy source</strong>, and drop it into your target project.
          </li>
        </ol>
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
