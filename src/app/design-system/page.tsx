import type { Metadata } from "next";
import Link from "next/link";
import {
  ProjectKitBuilder,
  type ProjectKitOption,
} from "@/components/showcase/project-kit-builder";
import { getItemsByCategory } from "@/registry";
import {
  TEMPLATE_ENTRY_MAP,
  getCopyManifestMap,
  getGlobalsCssSource,
  getTemplateBundleMap,
  getUtilsTsSource,
} from "@/registry/source-loader";

export const metadata: Metadata = {
  title: "Design System",
  description: "Compare styles, copy CSS or download a styled Next.js starter.",
};

const COLOR_TOKENS = [
  {
    name: "Background",
    variable: "--background",
    light: "#ffffff",
    dark: "#0b0f19",
  },
  {
    name: "Foreground",
    variable: "--foreground",
    light: "#0f172a",
    dark: "#f1f5f9",
  },
  { name: "Surface", variable: "--surface", light: "#f8fafc", dark: "#111827" },
  {
    name: "Surface Elevated",
    variable: "--surface-elevated",
    light: "#ffffff",
    dark: "#161f32",
  },
  { name: "Muted", variable: "--muted", light: "#f1f5f9", dark: "#1e293b" },
  {
    name: "Muted Foreground",
    variable: "--muted-foreground",
    light: "#64748b",
    dark: "#94a3b8",
  },
  { name: "Border", variable: "--border", light: "#e2e8f0", dark: "#1e293b" },
  {
    name: "Border Strong",
    variable: "--border-strong",
    light: "#cbd5e1",
    dark: "#334155",
  },
  { name: "Primary", variable: "--primary", light: "#2563eb", dark: "#3b82f6" },
  {
    name: "Primary Hover",
    variable: "--primary-hover",
    light: "#1d4ed8",
    dark: "#60a5fa",
  },
  {
    name: "Primary Muted",
    variable: "--primary-muted",
    light: "#eff6ff",
    dark: "#172554",
  },
  { name: "Ring", variable: "--ring", light: "#2563eb", dark: "#3b82f6" },
  { name: "Success", variable: "--success", light: "#16a34a", dark: "#22c55e" },
  { name: "Warning", variable: "--warning", light: "#d97706", dark: "#f59e0b" },
  {
    name: "Destructive",
    variable: "--destructive",
    light: "#dc2626",
    dark: "#ef4444",
  },
  {
    name: "Secondary",
    variable: "--secondary",
    light: "#f1f5f9",
    dark: "#1e293b",
  },
] as const;

const TYPE_SCALE = [
  {
    label: "Display",
    classes: "text-4xl font-semibold tracking-tight",
    spec: "2.25rem / 600",
  },
  {
    label: "Page Title",
    classes: "text-3xl font-semibold tracking-tight",
    spec: "1.875rem / 600",
  },
  {
    label: "Section Heading",
    classes: "text-xl font-semibold tracking-tight",
    spec: "1.25rem / 600",
  },
  {
    label: "Card Title",
    classes: "text-base font-semibold",
    spec: "1rem / 600",
  },
  {
    label: "Body Copy",
    classes: "text-sm leading-6 text-muted-foreground",
    spec: "0.875rem / 400",
  },
  {
    label: "Caption / Mono",
    classes: "font-mono text-xs text-muted-foreground",
    spec: "0.75rem / mono",
  },
] as const;

const FONT_WEIGHTS = [
  { label: "Regular", className: "font-normal", weight: "400" },
  { label: "Medium", className: "font-medium", weight: "500" },
  { label: "Semibold", className: "font-semibold", weight: "600" },
  { label: "Bold", className: "font-bold", weight: "700" },
] as const;

const SPACING_SCALE = [
  { token: "1", px: "4px", widthClass: "w-1" },
  { token: "2", px: "8px", widthClass: "w-2" },
  { token: "3", px: "12px", widthClass: "w-3" },
  { token: "4", px: "16px", widthClass: "w-4" },
  { token: "6", px: "24px", widthClass: "w-6" },
  { token: "8", px: "32px", widthClass: "w-8" },
  { token: "12", px: "48px", widthClass: "w-12" },
  { token: "16", px: "64px", widthClass: "w-16" },
  { token: "24", px: "96px", widthClass: "w-24" },
] as const;

const RADII = [
  {
    name: "Small",
    variable: "--radius-sm",
    className: "rounded-sm",
    value: "0.375rem",
  },
  {
    name: "Medium",
    variable: "--radius-md",
    className: "rounded-md",
    value: "0.5rem",
  },
  {
    name: "Large",
    variable: "--radius-lg",
    className: "rounded-lg",
    value: "0.75rem",
  },
  {
    name: "Extra Large",
    variable: "--radius-xl",
    className: "rounded-xl",
    value: "1rem",
  },
  {
    name: "Full Pill",
    variable: "rounded-full",
    className: "rounded-full",
    value: "9999px",
  },
] as const;

const SHADOWS = [
  { name: "Shadow SM", variable: "--shadow-sm", className: "shadow-sm" },
  { name: "Shadow MD", variable: "--shadow-md", className: "shadow-md" },
  { name: "Shadow LG", variable: "--shadow-lg", className: "shadow-lg" },
] as const;

const BREAKPOINTS = [
  {
    name: "sm",
    width: "640px",
    usage: "Large phones & compact two-column cards",
  },
  { name: "md", width: "768px", usage: "Tablets & expanded navigation links" },
  {
    name: "lg",
    width: "1024px",
    usage: "Laptops & fixed left sidebar dashboard",
  },
  { name: "xl", width: "1280px", usage: "Desktop multi-column grids" },
  {
    name: "2xl",
    width: "1536px",
    usage: "Wide monitors & max-width containers",
  },
] as const;

export default async function DesignSystemPage() {
  const templates = getItemsByCategory("templates");
  const [globalsCss, utilsTs, manifestMap] = await Promise.all([
    getGlobalsCssSource(),
    getUtilsTsSource(),
    getCopyManifestMap(templates),
  ]);
  const bundleMap = await getTemplateBundleMap(templates, manifestMap);

  const projectOptions: ProjectKitOption[] = [
    {
      id: "blank-starter",
      name: "Blank Starter",
      description:
        "Clean folder structure + pre-themed tokens ready for copy-paste.",
      dependencies: ["clsx", "tailwind-merge", "lucide-react", "motion"],
      bundleFiles: [],
    },
    ...templates.map((item) => {
      const entry = TEMPLATE_ENTRY_MAP[item.id];
      return {
        id: item.id,
        name: item.name,
        description: item.description,
        entryComponent: entry?.component,
        entryImportPath: entry?.importPath,
        setupSteps: item.setupSteps,
        dependencies: Array.from(
          new Set([
            "clsx",
            "tailwind-merge",
            "lucide-react",
            "motion",
            ...item.dependencies,
          ]),
        ),
        bundleFiles: bundleMap[item.id] ?? [],
      };
    }),
  ];

  return (
    <div className="w-full min-w-0 space-y-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">
            Design System
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            Building in Studio? Set colors, fonts and spacing in{" "}
            <strong>Brand &rarr; Design system</strong>. Choose Save kit to
            reuse the style on another project. This page is optional.
          </p>
        </div>
        <Link
          href="/studio?panel=brand"
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-hover"
        >
          Open Brand in Studio
        </Link>
      </header>
      <ProjectKitBuilder
        projects={projectOptions}
        globalsCss={globalsCss}
        utilsTs={utilsTs}
      />
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Library defaults</h2>
        <div className="grid items-start gap-x-8 gap-y-3 lg:grid-cols-2">
          <details className="rounded-xl border border-border p-4">
            <summary className="cursor-pointer font-medium">
              Colors and CSS names
            </summary>
            <p className="my-3 text-xs text-muted-foreground">
              Light and dark values before your custom styles.
            </p>
            <ul className="space-y-2">
              {COLOR_TOKENS.map((token) => (
                <li
                  key={token.variable}
                  className="flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <code title={token.name}>{token.variable}</code>
                  <span className="flex gap-3">
                    {[token.light, token.dark].map((color, i) => (
                      <span
                        key={i}
                        className="flex items-center gap-1 font-mono"
                      >
                        <span
                          className="size-4 rounded border border-border"
                          style={{ backgroundColor: color }}
                        />
                        {color}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </details>
          <details className="rounded-xl border border-border p-4">
            <summary className="cursor-pointer font-medium">
              Text sizes and weights
            </summary>
            {TYPE_SCALE.map((t) => (
              <div
                key={t.label}
                className="mt-3 flex flex-wrap items-baseline justify-between gap-2"
              >
                <span className={t.classes}>{t.label}</span>
                <code className="text-xs">{t.spec}</code>
              </div>
            ))}
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              {FONT_WEIGHTS.map((w) => (
                <span key={w.label} className={w.className}>
                  {w.label} {w.weight}
                </span>
              ))}
            </div>
          </details>
          <details className="rounded-xl border border-border p-4">
            <summary className="cursor-pointer font-medium">
              Spacing, corners and shadows
            </summary>
            <div className="my-5 flex flex-wrap items-end gap-4">
              {SPACING_SCALE.map((step) => (
                <div key={step.token} className="space-y-2 text-xs">
                  <div className={step.widthClass + " h-2 bg-primary"} />
                  {step.px}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              {[...RADII, ...SHADOWS].map((r) => (
                <code
                  className={
                    r.className +
                    " border border-border bg-surface-elevated p-3 text-xs"
                  }
                  key={r.name}
                >
                  {r.className}
                </code>
              ))}
            </div>
          </details>
          <details className="rounded-xl border border-border p-4">
            <summary className="cursor-pointer font-medium">
              Responsive layouts
            </summary>
            <p className="my-3 text-sm">
              Start with one column. Add <code>md:grid-cols-2</code> to a grid
              for two columns from 768px up.
            </p>
            {BREAKPOINTS.map((b) => (
              <div key={b.name} className="mt-2 flex gap-3 text-xs">
                <code className="w-20 shrink-0">
                  {b.name} {b.width}
                </code>
                {b.usage}
              </div>
            ))}
          </details>
        </div>
      </section>
      <Link
        href="/docs"
        className="inline-block text-sm font-medium text-primary hover:underline"
      >
        How to build and export a site &rarr;
      </Link>
    </div>
  );
}
