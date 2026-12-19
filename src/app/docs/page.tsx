import type { Metadata } from "next";
import { FolderTree, Rocket, Server } from "lucide-react";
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
    "Simple step-by-step guide to build any project with WebCraft UI, download the starter folder, and connect a Java Spring Boot API.",
};

const FIXED_STRUCTURE = `my-client-project/
├── public/
│   └── images/            # Client photos and logos
├── src/
│   ├── app/
│   │   ├── globals.css    # Theme colors (light & dark)
│   │   ├── layout.tsx     # Fonts, page title & theme script
│   │   ├── page.tsx       # Your homepage
│   │   ├── sitemap.ts     # Auto SEO sitemap
│   │   ├── robots.ts      # Search engine rules
│   │   └── api/contact/   # Ready contact API starter
│   ├── components/
│   │   ├── ui/            # Buttons, cards, modals, animations
│   │   ├── forms/         # Inputs, selects, switches, combobox
│   │   ├── feedback/      # Alerts & toasts
│   │   └── navigation/    # Navbars & footers
│   ├── sections/          # Hero, about, pricing, FAQ, contact
│   ├── templates/         # Complete full-page websites
│   ├── config/site.ts     # Client name, email, phone & links
│   ├── hooks/             # Your custom React hooks
│   ├── lib/utils.ts       # Shared cn() helper
│   └── types/index.ts     # Shared TypeScript types
├── .env.example           # Environment variable template
├── package.json           # All Next.js & UI packages
└── tsconfig.json          # "@/*" points to "./src/*"`;

const BUILD_STEPS = [
  {
    step: 1,
    title: "Download a ready folder",
    description:
      "Use the Download button above (for a blank starter) or go to Design System to pick a template, brand color, and corner style, then download the .zip.",
  },
  {
    step: 2,
    title: "Unzip and install packages",
    description:
      "Extract the .zip folder, open a terminal inside it, and install everything listed in package.json.",
    command: "npm install",
  },
  {
    step: 3,
    title: "Start the website locally",
    description:
      "Run the dev server and open http://localhost:3000 in your browser.",
    command: "npm run dev",
  },
  {
    step: 4,
    title: "Change the client name & colors",
    description:
      "Edit client details inside src/config/site.ts. To change brand colors later, update --primary inside src/app/globals.css.",
  },
  {
    step: 5,
    title: "Copy and paste any extra components",
    description:
      "Open Components, Forms, Navigation, or Sections. Click the Code tab, click Copy source, and paste it into the exact matching folder under src/.",
  },
  {
    step: 6,
    title: "Add real photos & text",
    description:
      "Put client photos inside public/images/ and replace the sample text and placeholder cards with real content.",
  },
  {
    step: 7,
    title: "Connect your backend API (optional)",
    description:
      "If your site saves forms or loads database data, connect your Java Spring Boot API (or any backend) using the 3 steps right below.",
  },
  {
    step: 8,
    title: "Check for errors & launch",
    description:
      "Run these checks to make sure everything compiles cleanly before deploying to Vercel or your server.",
    command: "npx tsc --noEmit && npm run lint && npm run build",
  },
] as const;

const SPRING_LAYOUT = `client-project/
├── frontend/   # Your downloaded WebCraft UI .zip (Next.js, port 3000)
└── backend/    # Your Java Spring Boot API (port 8080)`;

const ENV_SNIPPET = `NEXT_PUBLIC_API_URL=http://localhost:8080`;

const SPRING_CONTROLLER = `@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "http://localhost:3000")
public class ContactController {
    @PostMapping
    public ResponseEntity<Map<String, Object>> submit(@RequestBody ContactRequest req) {
        // Save to database or send email
        return ResponseEntity.ok(Map.of("ok", true));
    }
}`;

const FRONTEND_FETCH = `<ContactSection
  title="Get in touch"
  onSubmit={async (payload) => {
    const res = await fetch(\`\${process.env.NEXT_PUBLIC_API_URL}/api/contact\`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Request failed");
  }}
/>`;

const FOLDER_RULES = [
  { path: "src/components/ui/", role: "Buttons, cards, modals, tables, and animations." },
  { path: "src/components/forms/", role: "Inputs, textareas, selects, checkboxes, and combobox." },
  { path: "src/components/feedback/", role: "Alerts and toast notifications." },
  { path: "src/components/navigation/", role: "Responsive navbars, sidebars, pagination, and footers." },
  { path: "src/sections/", role: "Full page blocks like hero, pricing, FAQ, and contact." },
  { path: "src/templates/", role: "Complete multi-section websites ready to customize." },
  { path: "src/components/showcase/", role: "Dashboard-only code. You never need to copy this folder." },
  { path: "src/registry/", role: "Library catalog and source file loader." },
  { path: "src/lib/utils.ts", role: "Small cn() helper used by every component." },
] as const;

const COMMANDS = [
  { cmd: "npm run dev", desc: "Open the project locally in your browser." },
  { cmd: "npm run build", desc: "Build the final production website." },
  { cmd: "npm run lint", desc: "Check code style and catch common bugs." },
  { cmd: "npm test", desc: "Verify library files, links, and imports." },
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
  "package.json (all Next.js & UI packages)",
  "tsconfig.json, next.config.ts, eslint.config.mjs",
  ".gitignore & .env.example",
  "README.md",
  "src/app/sitemap.ts & src/app/robots.ts",
  "src/app/api/contact/route.ts",
  "src/app/globals.css, layout.tsx & page.tsx",
  "src/lib/utils.ts, src/types/index.ts & src/config/site.ts",
  "Ready folders under src/components/, src/sections/, src/templates/ & public/images/",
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
            A simple, step-by-step guide to start any website, copy components,
            and connect your backend API (like Java Spring Boot).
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
              Starter Folder
            </div>
            <h2
              id="starter-structure-heading"
              className="text-xl font-semibold tracking-tight text-foreground"
            >
              Download the fixed project structure
            </h2>
            <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
              Use this same folder layout for every client project so copied
              components work right away without changing any import paths.
            </p>
          </div>
          <StarterDownloadButton globalsCss={globalsCss} utilsTs={utilsTs} />
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-foreground">
                Folder layout
              </span>
              <CopyButton value={FIXED_STRUCTURE} label="Copy tree" />
            </div>
            <pre className="overflow-x-auto rounded-xl border border-border bg-surface p-4 font-mono text-xs leading-6 text-foreground">
              <code>{FIXED_STRUCTURE}</code>
            </pre>
          </div>

          <div className="space-y-2 lg:col-span-5">
            <span className="block text-xs font-medium text-foreground">
              What is inside the .zip
            </span>
            <ul className="space-y-2 rounded-xl border border-border bg-surface p-4">
              {INCLUDED_FILES.map((file) => (
                <li
                  key={file}
                  className="text-xs leading-5 text-muted-foreground"
                >
                  • <span className="font-mono text-foreground">{file}</span>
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
            How to build any project (8 simple steps)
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

      <section
        aria-labelledby="spring-boot-heading"
        className="space-y-6 rounded-2xl border border-border bg-surface-elevated p-6 shadow-sm"
      >
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Server className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2
              id="spring-boot-heading"
              className="text-xl font-semibold tracking-tight text-foreground"
            >
              Connecting a backend API (Java / Spring Boot)
            </h2>
          </div>
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            Yes — you can connect any Spring Boot API directly to these
            templates. Keep your frontend and backend as two separate folders so
            both stay clean and easy to deploy.
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-foreground">
              Recommended folder setup
            </span>
            <CopyButton value={SPRING_LAYOUT} label="Copy layout" />
          </div>
          <pre className="overflow-x-auto rounded-lg border border-border bg-surface p-4 font-mono text-xs leading-6 text-foreground">
            <code>{SPRING_LAYOUT}</code>
          </pre>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <div className="space-y-2 rounded-xl border border-border bg-surface p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-foreground">
                Step 1: Add API URL in <code className="font-mono">.env.local</code>
              </p>
              <CopyButton value={ENV_SNIPPET} label="Copy" />
            </div>
            <pre className="overflow-x-auto rounded-lg border border-border bg-surface-elevated p-3 font-mono text-xs leading-6 text-foreground">
              <code>{ENV_SNIPPET}</code>
            </pre>
            <p className="text-xs leading-5 text-muted-foreground">
              Change this URL to your live backend domain when you deploy.
            </p>
          </div>

          <div className="space-y-2 rounded-xl border border-border bg-surface p-4 lg:col-span-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-foreground">
                Step 2: Allow Next.js requests in Spring Boot (CORS)
              </p>
              <CopyButton value={SPRING_CONTROLLER} label="Copy Java" />
            </div>
            <pre className="overflow-x-auto rounded-lg border border-border bg-surface-elevated p-3 font-mono text-xs leading-6 text-foreground">
              <code>{SPRING_CONTROLLER}</code>
            </pre>
            <p className="text-xs leading-5 text-muted-foreground">
              For production, replace <code className="font-mono">http://localhost:3000</code> with your real website domain (or use a global <code className="font-mono">WebMvcConfigurer</code>).
            </p>
          </div>
        </div>

        <div className="space-y-2 rounded-xl border border-border bg-surface p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-foreground">
              Step 3: Send form data using <code className="font-mono">onSubmit</code>
            </p>
            <CopyButton value={FRONTEND_FETCH} label="Copy JSX" />
          </div>
          <pre className="overflow-x-auto rounded-lg border border-border bg-surface-elevated p-3 font-mono text-xs leading-6 text-foreground">
            <code>{FRONTEND_FETCH}</code>
          </pre>
          <p className="text-xs leading-5 text-muted-foreground">
            The same pattern works for <code className="font-mono">NewsletterFooter</code>, booking forms, or loading lists into <code className="font-mono">DataTable</code>. To hide secret API keys, call Spring Boot from <code className="font-mono">src/app/api/contact/route.ts</code> instead.
          </p>
        </div>
      </section>

      <section aria-labelledby="architecture-heading" className="space-y-4">
        <h2
          id="architecture-heading"
          className="text-xl font-semibold tracking-tight text-foreground"
        >
          What goes in each folder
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
              Adding a new component to WebCraft UI
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Follow these 4 short steps to list your own reusable code in this
              dashboard.
            </p>
          </div>
          <CopyButton value={REGISTER_SNIPPET} label="Copy entry" />
        </div>

        <ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
          <li>
            Create your file under{" "}
            <code className="font-mono text-foreground">src/components/</code>,{" "}
            <code className="font-mono text-foreground">src/sections/</code>, or{" "}
            <code className="font-mono text-foreground">src/templates/</code>.
          </li>
          <li>
            Add an entry (like below) to{" "}
            <code className="font-mono text-foreground">REGISTRY_ITEMS</code> in{" "}
            <code className="font-mono text-foreground">src/registry/index.ts</code>.
          </li>
          <li>
            Add its live preview in{" "}
            <code className="font-mono text-foreground">
              src/components/showcase/registry-preview-map.tsx
            </code>
            .
          </li>
          <li>
            If it is a template, also add its slug to{" "}
            <code className="font-mono text-foreground">
              src/app/templates/preview/[slug]/page.tsx
            </code>
            .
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
          Useful commands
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
