import type { Metadata } from "next";
import Link from "next/link";
import { CopyButton } from "@/components/showcase/copy-button";
import { StarterDownloadButton } from "@/components/showcase/starter-download-button";
import {
  getGlobalsCssSource,
  getUtilsTsSource,
} from "@/registry/source-loader";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Create a Studio project, style it, add content and export a working Next.js site.",
};

const steps = [
  [
    "Create a project",
    "In Projects, enter a client name and choose a starting point. Try Six-section starter for your first site. Select Create project.",
    "Check that the new name appears and the page has layers.",
  ],
  [
    "Set the brand",
    "Open Brand and enter contact information in Business details. In Design system, choose colors and fonts. Save kit lets you reuse these choices.",
    "Check a heading, a button and the contact details in the preview.",
  ],
  [
    "Build the page",
    "Use Add block to insert a section. Drag layers to reorder them. Choose Edit canvas and double-click text to change it. Press Enter to save.",
    "Read the page from top to bottom. Try a navigation link and the main button.",
  ],
  [
    "Check the site",
    "Switch between mobile and desktop previews. Open Commands and search for Project health. Review warnings and replace sample text, images and links.",
    "Check for clipped text and test any connected form with sample data.",
  ],
  [
    "Back up and export",
    "Choose Projects then Back up workspace. Keep this file private. In Export, choose Next.js project for a complete site or Component bundle for files to merge into another app.",
    "For a complete site, extract the ZIP and follow the local test below.",
  ],
] as const;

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
  {
    path: "src/components/ui/",
    role: "Buttons, cards, modals, tables, and animations.",
  },
  {
    path: "src/components/forms/",
    role: "Inputs, textareas, selects, checkboxes, and combobox.",
  },
  { path: "src/components/feedback/", role: "Alerts and toast notifications." },
  {
    path: "src/components/navigation/",
    role: "Responsive navbars, sidebars, pagination, and footers.",
  },
  {
    path: "src/sections/",
    role: "Full page blocks like hero, pricing, FAQ, and contact.",
  },
  {
    path: "src/templates/",
    role: "Complete multi-section websites ready to customize.",
  },
  {
    path: "src/components/showcase/",
    role: "Dashboard-only code. You never need to copy this folder.",
  },
  { path: "src/registry/", role: "Library catalog and source file loader." },
  {
    path: "src/lib/utils.ts",
    role: "Small cn() helper used by every component.",
  },
] as const;

const COMMANDS = [
  { cmd: "npm run dev", desc: "Open the project locally in your browser." },
  { cmd: "npm run build", desc: "Build the final production website." },
  { cmd: "npm run lint", desc: "Check code style and catch common bugs." },
  { cmd: "npm test", desc: "Run the WebCraft test suite." },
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

export default async function DocsPage() {
  const [globalsCss, utilsTs] = await Promise.all([
    getGlobalsCssSource(),
    getUtilsTsSource(),
  ]);

  return (
    <div className="w-full min-w-0 space-y-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">
            Documentation
          </h1>
          <p className="text-sm text-muted-foreground">
            Build your first site in Studio. You can do all five steps without
            writing code.
          </p>
        </div>
        <Link
          href="/studio?panel=projects"
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-hover"
        >
          Open Projects in Studio
        </Link>
      </header>
      <div className="grid items-start gap-8 xl:grid-cols-[3fr_2fr]">
        <section>
          <h2 className="text-xl font-semibold">Build a site in Studio</h2>
          <ol className="mt-2 divide-y divide-border">
            {steps.map(([title, action, check], i) => (
              <li key={title} className="flex gap-4 py-4">
                <span
                  aria-hidden="true"
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-primary-muted text-sm font-semibold text-primary"
                >
                  {i + 1}
                </span>
                <div className="space-y-1">
                  <h3 className="font-semibold">{title}</h3>
                  <p className="max-w-prose text-sm leading-6">{action}</p>
                  <p className="text-sm leading-6 text-muted-foreground">
                    {check}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <aside className="min-w-0 space-y-6 rounded-xl border border-border bg-surface p-5 text-sm leading-6">
          <div className="space-y-2">
            <h2 className="text-lg font-semibold">Do I need Design System?</h2>
            <p>
              Studio already includes design controls. Use Brand to change the
              site you are working on.
            </p>
            <p>
              Use the separate{" "}
              <Link
                href="/design-system"
                className="font-medium text-primary underline"
              >
                Design System
              </Link>{" "}
              to compare colors, copy styles into code or download a new
              starter. Those choices stay separate from your Studio project.
            </p>
          </div>
          <div className="space-y-3 border-t border-border pt-5">
            <h2 className="text-lg font-semibold">
              Test the exported site locally
            </h2>
            <p>
              With Node.js and npm installed, open a terminal in the extracted
              folder containing <code>package.json</code>.
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-surface-elevated p-3">
              <pre className="text-xs leading-6">
                <code>{"npm install\nnpm run dev"}</code>
              </pre>
              <CopyButton
                value={"npm install\nnpm run dev"}
                label="Copy commands"
              />
            </div>
            <p>
              Open the local address shown in the terminal. Check the site, then
              press Ctrl+C and run <code>npm run build</code>. A successful
              build confirms the project compiles. Publishing is a separate
              step.
            </p>
          </div>
        </aside>
      </div>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Developer guides</h2>
        <div className="divide-y divide-border border-y border-border text-sm leading-6">
          <details className="space-y-3 py-4">
            <summary className="w-fit cursor-pointer font-medium">
              Start with code or reuse a component
            </summary>
            <p>
              For a new app, download the blank starter and run the local test
              above. For an existing app, go straight to the{" "}
              <Link href="/components" className="text-primary underline">
                component library
              </Link>
              .
            </p>
            <StarterDownloadButton globalsCss={globalsCss} utilsTs={utilsTs} />
            <p>
              Open Code on a component, check its dependencies and copy the
              source to the path shown. Use the example on your page and check
              the result in the browser.
            </p>
            <dl className="grid gap-3 md:grid-cols-2">
              {FOLDER_RULES.map((rule) => (
                <div key={rule.path}>
                  <dt>
                    <code>{rule.path}</code>
                  </dt>
                  <dd className="text-muted-foreground">{rule.role}</dd>
                </div>
              ))}
            </dl>
          </details>
          <details className="space-y-3 py-4">
            <summary className="w-fit cursor-pointer font-medium">
              Connect a contact form to Spring Boot
            </summary>
            <p>
              For local development, run the frontend on port 3000 and the API
              on 8080. Add the public API address to the frontend .env.local and
              restart it. Define ContactRequest to match your form fields.
            </p>
            {[
              ["Frontend environment", ENV_SNIPPET],
              ["Spring controller", SPRING_CONTROLLER],
              ["Client component", FRONTEND_FETCH],
            ].map(([label, code]) => (
              <div key={label} className="space-y-2">
                <div className="flex flex-wrap items-center justify-between">
                  <strong>{label}</strong>
                  <CopyButton value={code} label="Copy" />
                </div>
                <pre className="overflow-auto rounded-lg bg-surface p-3 text-xs leading-6">
                  <code>{code}</code>
                </pre>
              </div>
            ))}
            <p>
              Submit sample data and check the POST response in the browser
              network panel. The example acknowledges the request. Add
              validation and storage or email delivery before using it with
              clients.
            </p>
          </details>
          <details className="space-y-3 py-4">
            <summary className="w-fit cursor-pointer font-medium">
              Add a component to WebCraft
            </summary>
            <p>
              Create your component in <code>src/components/ui</code>. Add its
              entry to <code>REGISTRY_ITEMS</code> in{" "}
              <code>src/registry/index.ts</code> and its preview to{" "}
              <code className="break-all">
                src/components/showcase/registry-preview-map.tsx
              </code>
              .
            </p>
            <CopyButton value={REGISTER_SNIPPET} label="Copy entry" />
            <pre className="overflow-auto rounded-lg bg-surface p-3 text-xs leading-6">
              <code>{REGISTER_SNIPPET}</code>
            </pre>
            <p>
              Search for the component in the library and verify Preview and
              Code. Run these checks from the WebCraft folder.
            </p>
            {COMMANDS.map((c) => (
              <div key={c.cmd} className="flex flex-wrap gap-3">
                <code className="w-32">{c.cmd}</code>
                {c.desc}
              </div>
            ))}
          </details>
        </div>
      </section>
    </div>
  );
}
