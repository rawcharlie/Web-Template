import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MousePointerClick, Shapes } from "lucide-react";
import { Checkbox } from "@/components/forms/checkbox";
import { Input } from "@/components/forms/input";
import { Select } from "@/components/forms/select";
import { Switch } from "@/components/forms/switch";
import { Textarea } from "@/components/forms/textarea";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/showcase/breadcrumbs";
import {
  ProjectKitBuilder,
  type ProjectKitOption,
} from "@/components/showcase/project-kit-builder";
import { ThemePresets } from "@/components/showcase/theme-presets";
import { getItemsByCategory } from "@/registry";
import {
  getCopyManifestMap,
  getGlobalsCssSource,
  getTemplateBundleMap,
  getUtilsTsSource,
} from "@/registry/source-loader";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Design System",
  description:
    "Semantic tokens, typography, spacing, components, breakpoints, and theming guidelines for WebCraft UI.",
};

const COLOR_TOKENS = [
  { name: "Background", variable: "--background", light: "#ffffff", dark: "#0b0f19", swatch: "bg-background border border-border" },
  { name: "Foreground", variable: "--foreground", light: "#0f172a", dark: "#f1f5f9", swatch: "bg-foreground" },
  { name: "Surface", variable: "--surface", light: "#f8fafc", dark: "#111827", swatch: "bg-surface border border-border" },
  { name: "Surface Elevated", variable: "--surface-elevated", light: "#ffffff", dark: "#161f32", swatch: "bg-surface-elevated border border-border" },
  { name: "Muted", variable: "--muted", light: "#f1f5f9", dark: "#1e293b", swatch: "bg-muted border border-border" },
  { name: "Muted Foreground", variable: "--muted-foreground", light: "#64748b", dark: "#94a3b8", swatch: "bg-muted-foreground" },
  { name: "Border", variable: "--border", light: "#e2e8f0", dark: "#1e293b", swatch: "bg-border" },
  { name: "Border Strong", variable: "--border-strong", light: "#cbd5e1", dark: "#334155", swatch: "bg-border-strong" },
  { name: "Primary", variable: "--primary", light: "#2563eb", dark: "#3b82f6", swatch: "bg-primary" },
  { name: "Primary Hover", variable: "--primary-hover", light: "#1d4ed8", dark: "#60a5fa", swatch: "bg-primary-hover" },
  { name: "Primary Muted", variable: "--primary-muted", light: "#eff6ff", dark: "#172554", swatch: "bg-primary-muted border border-border" },
  { name: "Ring", variable: "--ring", light: "#2563eb", dark: "#3b82f6", swatch: "bg-ring" },
  { name: "Success", variable: "--success", light: "#16a34a", dark: "#22c55e", swatch: "bg-success" },
  { name: "Warning", variable: "--warning", light: "#d97706", dark: "#f59e0b", swatch: "bg-warning" },
  { name: "Destructive", variable: "--destructive", light: "#dc2626", dark: "#ef4444", swatch: "bg-destructive" },
  { name: "Secondary", variable: "--secondary", light: "#f1f5f9", dark: "#1e293b", swatch: "bg-secondary border border-border" },
] as const;

const TYPE_SCALE = [
  { label: "Display", sample: "Build faster with tokens", classes: "text-4xl font-semibold tracking-tight", spec: "2.25rem / 600" },
  { label: "Page Title", sample: "Reusable Component Library", classes: "text-3xl font-semibold tracking-tight", spec: "1.875rem / 600" },
  { label: "Section Heading", sample: "Semantic Color Architecture", classes: "text-xl font-semibold tracking-tight", spec: "1.25rem / 600" },
  { label: "Card Title", sample: "Responsive Preview Card", classes: "text-base font-semibold", spec: "1rem / 600" },
  { label: "Body Copy", sample: "Clean typography with generous line height and accessible contrast across themes.", classes: "text-sm leading-6 text-muted-foreground", spec: "0.875rem / 400" },
  { label: "Caption / Mono", sample: "src/app/globals.css · --primary: #2563eb", classes: "font-mono text-xs text-muted-foreground", spec: "0.75rem / mono" },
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
  { name: "Small", variable: "--radius-sm", className: "rounded-sm", value: "0.375rem" },
  { name: "Medium", variable: "--radius-md", className: "rounded-md", value: "0.5rem" },
  { name: "Large", variable: "--radius-lg", className: "rounded-lg", value: "0.75rem" },
  { name: "Extra Large", variable: "--radius-xl", className: "rounded-xl", value: "1rem" },
  { name: "Full Pill", variable: "rounded-full", className: "rounded-full", value: "9999px" },
] as const;

const SHADOWS = [
  { name: "Shadow SM", variable: "--shadow-sm", className: "shadow-sm" },
  { name: "Shadow MD", variable: "--shadow-md", className: "shadow-md" },
  { name: "Shadow LG", variable: "--shadow-lg", className: "shadow-lg" },
] as const;

const BREAKPOINTS = [
  { name: "sm", width: "640px", usage: "Large phones & compact two-column cards" },
  { name: "md", width: "768px", usage: "Tablets & expanded navigation links" },
  { name: "lg", width: "1024px", usage: "Laptops & fixed left sidebar dashboard" },
  { name: "xl", width: "1280px", usage: "Desktop multi-column grids" },
  { name: "2xl", width: "1536px", usage: "Wide monitors & max-width containers" },
] as const;

const CONTAINERS = [
  { label: "Prose / Reading", className: "max-w-3xl", value: "48rem (768px)" },
  { label: "Dashboard Content", className: "max-w-6xl", value: "72rem (1152px)" },
  { label: "Wide Template Band", className: "max-w-7xl", value: "80rem (1280px)" },
] as const;

const TEMPLATE_ENTRY_MAP: Record<
  string,
  { component: string; importPath: string }
> = {
  "dental-clinic": {
    component: "DentalClinicTemplate",
    importPath: "@/templates/healthcare/dental-clinic-template",
  },
  "homestay-hotel": {
    component: "HomestayHotelTemplate",
    importPath: "@/templates/hospitality/homestay-hotel-template",
  },
  "developer-portfolio": {
    component: "DeveloperPortfolioTemplate",
    importPath: "@/templates/portfolio/developer-portfolio-template",
  },
  "saas-landing": {
    component: "SaasLandingTemplate",
    importPath: "@/templates/saas/saas-landing-template",
  },
  "business-website": {
    component: "BusinessWebsiteTemplate",
    importPath: "@/templates/business/business-website-template",
  },
  "ecommerce-storefront": {
    component: "EcommerceStorefrontTemplate",
    importPath: "@/templates/ecommerce/ecommerce-storefront-template",
  },
  "sign-in": {
    component: "SignInTemplate",
    importPath: "@/templates/auth/sign-in-template",
  },
  "sign-up": {
    component: "SignUpTemplate",
    importPath: "@/templates/auth/sign-up-template",
  },
  "admin-dashboard": {
    component: "AdminDashboardTemplate",
    importPath: "@/templates/dashboard/admin-dashboard-template",
  },
  "restaurant-cafe": {
    component: "RestaurantCafeTemplate",
    importPath: "@/templates/hospitality/restaurant-cafe-template",
  },
  "restaurant-whatsapp": {
    component: "RestaurantWhatsappTemplate",
    importPath: "@/templates/hospitality/restaurant-whatsapp-template",
  },
};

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
      description: "Clean folder structure + pre-themed tokens ready for copy-paste.",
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
          new Set(["clsx", "tailwind-merge", "lucide-react", "motion", ...item.dependencies])
        ),
        bundleFiles: bundleMap[item.id] ?? [],
      };
    }),
  ];

  return (
    <div className="flex flex-col gap-12">
      <div className="space-y-4">
        <Breadcrumbs
          items={[{ label: "Overview", href: "/" }, { label: "Design System" }]}
        />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Design System
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              Visual specification for all semantic tokens, typography, spacing,
              elevation, breakpoints, and core primitives defined in{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                src/app/globals.css
              </code>
              .
            </p>
          </div>
          <Badge variant="primary">Tailwind CSS v4 Tokens</Badge>
        </div>
      </div>

      <ProjectKitBuilder
        projects={projectOptions}
        globalsCss={globalsCss}
        utilsTs={utilsTs}
      />

      <section aria-labelledby="color-tokens-heading" className="space-y-4">
        <h2
          id="color-tokens-heading"
          className="text-xl font-semibold tracking-tight text-foreground"
        >
          Semantic color tokens
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {COLOR_TOKENS.map((token) => (
            <div
              key={token.variable}
              className="flex flex-col gap-2.5 rounded-xl border border-border bg-surface-elevated p-3 shadow-sm"
            >
              <div className={cn("h-12 w-full rounded-lg", token.swatch)} aria-hidden="true" />
              <div className="min-w-0 space-y-0.5">
                <p className="truncate text-sm font-medium text-foreground">
                  {token.name}
                </p>
                <p className="truncate font-mono text-xs text-muted-foreground">
                  {token.variable}
                </p>
                <p className="truncate font-mono text-[11px] text-muted-foreground">
                  {token.light} / {token.dark}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="theme-compare-heading" className="space-y-4">
        <h2
          id="theme-compare-heading"
          className="text-xl font-semibold tracking-tight text-foreground"
        >
          Light &amp; dark theme comparison
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm">
            <span className="inline-flex rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
              Light (:root)
            </span>
            <h3 className="mt-3 text-lg font-semibold">High-contrast clarity</h3>
            <p className="mt-1 text-sm text-slate-600">
              Neutral white backgrounds, subtle slate borders, and blue accents.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-medium text-white">
                Primary Action
              </span>
              <span className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-medium text-slate-800">
                Surface Secondary
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0b0f19] p-6 text-slate-100 shadow-sm">
            <span className="inline-flex rounded-full bg-blue-950 px-2.5 py-0.5 text-xs font-medium text-blue-300">
              Dark (.dark)
            </span>
            <h3 className="mt-3 text-lg font-semibold">Restrained slate elevation</h3>
            <p className="mt-1 text-sm text-slate-400">
              Deep navy surfaces paired with crisp borders and luminous primary actions.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-lg bg-blue-500 px-3.5 py-1.5 text-xs font-medium text-slate-950">
                Primary Action
              </span>
              <span className="rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-1.5 text-xs font-medium text-slate-200">
                Surface Secondary
              </span>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="typography-heading" className="space-y-4">
        <h2
          id="typography-heading"
          className="text-xl font-semibold tracking-tight text-foreground"
        >
          Typography scale &amp; weights
        </h2>
        <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-sm">
          {TYPE_SCALE.map((entry) => (
            <div
              key={entry.label}
              className="flex flex-col gap-2 p-5 sm:flex-row sm:items-baseline sm:justify-between"
            >
              <div className="min-w-0">
                <p className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {entry.label}
                </p>
                <p className={cn("text-foreground", entry.classes)}>
                  {entry.sample}
                </p>
              </div>
              <code className="shrink-0 font-mono text-xs text-muted-foreground">
                {entry.spec}
              </code>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {FONT_WEIGHTS.map((entry) => (
            <div
              key={entry.weight}
              className="rounded-xl border border-border bg-surface-elevated p-4 shadow-sm"
            >
              <p className={cn("text-lg text-foreground", entry.className)}>
                {entry.label}
              </p>
              <p className="font-mono text-xs text-muted-foreground">
                {entry.weight} · {entry.className}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="spacing-heading" className="space-y-4">
        <h2
          id="spacing-heading"
          className="text-xl font-semibold tracking-tight text-foreground"
        >
          Spacing scale
        </h2>
        <div className="overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-sm">
          <ul className="divide-y divide-border">
            {SPACING_SCALE.map((entry) => (
              <li
                key={entry.token}
                className="flex items-center gap-4 px-5 py-3 text-sm"
              >
                <code className="w-12 shrink-0 font-mono text-xs font-medium text-foreground">
                  p-{entry.token}
                </code>
                <span className="w-14 shrink-0 font-mono text-xs text-muted-foreground">
                  {entry.px}
                </span>
                <div
                  className={cn("h-3 rounded-sm bg-primary", entry.widthClass)}
                  aria-hidden="true"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="radius-heading" className="space-y-4">
          <h2
            id="radius-heading"
            className="text-xl font-semibold tracking-tight text-foreground"
          >
            Border radius
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {RADII.map((radius) => (
              <div
                key={radius.name}
                className="flex flex-col items-start gap-2.5 rounded-xl border border-border bg-surface-elevated p-4 shadow-sm"
              >
                <div
                  className={cn(
                    "h-10 w-10 border-2 border-primary bg-primary-muted",
                    radius.className
                  )}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {radius.name}
                  </p>
                  <p className="font-mono text-xs text-muted-foreground">
                    {radius.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="shadow-heading" className="space-y-4">
          <h2
            id="shadow-heading"
            className="text-xl font-semibold tracking-tight text-foreground"
          >
            Elevation shadows
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {SHADOWS.map((shadow) => (
              <div
                key={shadow.variable}
                className={cn(
                  "flex min-h-28 flex-col justify-between rounded-xl border border-border bg-surface-elevated p-4",
                  shadow.className
                )}
              >
                <p className="text-sm font-medium text-foreground">
                  {shadow.name}
                </p>
                <code className="font-mono text-xs text-muted-foreground">
                  {shadow.variable}
                </code>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="grid gap-4">
          <Link
            href="/buttons"
            className="group flex items-start justify-between gap-4 rounded-xl border border-border bg-surface-elevated p-6 shadow-sm transition-colors hover:border-primary/40 hover:bg-muted/30"
          >
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-primary-muted text-primary">
                <MousePointerClick className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="space-y-1">
                <h2 className="text-base font-semibold text-foreground group-hover:text-primary">
                  Buttons Section
                </h2>
                <p className="text-xs leading-5 text-muted-foreground">
                  Explore all 9 variants, 8 sizes, pill CTAs, loading states,
                  interactive playground, and copyable source code.
                </p>
              </div>
            </div>
            <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden="true" />
          </Link>

          <Link
            href="/icons"
            className="group flex items-start justify-between gap-4 rounded-xl border border-border bg-surface-elevated p-6 shadow-sm transition-colors hover:border-primary/40 hover:bg-muted/30"
          >
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-primary-muted text-primary">
                <Shapes className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="space-y-1">
                <h2 className="text-base font-semibold text-foreground group-hover:text-primary">
                  Icons Section (Lucide React)
                </h2>
                <p className="text-xs leading-5 text-muted-foreground">
                  Search 56 curated icons across Actions, Contact &amp; WhatsApp,
                  Navigation, Shop &amp; Food, and Auth with one-click JSX copy.
                </p>
              </div>
            </div>
            <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden="true" />
          </Link>
        </div>

        <section aria-labelledby="forms-specimen" className="space-y-4 rounded-xl border border-border bg-surface-elevated p-6 shadow-sm">
          <h2 id="forms-specimen" className="text-lg font-semibold text-foreground">
            Form elements specimen
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Project Name" placeholder="Client Website" />
            <Select
              label="Theme Preset"
              defaultValue="blue"
              options={[
                { value: "blue", label: "Neutral Blue" },
                { value: "emerald", label: "Emerald Studio" },
              ]}
            />
          </div>
          <Textarea label="Notes" rows={2} placeholder="Brief styling notes..." />
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Checkbox label="Enable dark mode" defaultChecked />
            <Switch label="Auto-save" defaultChecked />
          </div>
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="containers-heading" className="space-y-4">
          <h2
            id="containers-heading"
            className="text-xl font-semibold tracking-tight text-foreground"
          >
            Layout containers
          </h2>
          <div className="overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-sm">
            <ul className="divide-y divide-border">
              {CONTAINERS.map((container) => (
                <li
                  key={container.className}
                  className="flex items-center justify-between gap-4 px-5 py-3.5 text-sm"
                >
                  <div>
                    <p className="font-medium text-foreground">
                      {container.label}
                    </p>
                    <code className="font-mono text-xs text-muted-foreground">
                      {container.className}
                    </code>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    {container.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="breakpoints-heading" className="space-y-4">
          <h2
            id="breakpoints-heading"
            className="text-xl font-semibold tracking-tight text-foreground"
          >
            Responsive breakpoints
          </h2>
          <div className="overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-sm">
            <ul className="divide-y divide-border">
              {BREAKPOINTS.map((bp) => (
                <li
                  key={bp.name}
                  className="flex flex-col gap-0.5 px-5 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-3">
                    <code className="w-10 font-mono text-xs font-semibold text-primary">
                      {bp.name}
                    </code>
                    <span className="font-mono text-xs text-foreground">
                      ≥ {bp.width}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {bp.usage}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <section
        aria-labelledby="customize-heading"
        className="space-y-4 rounded-2xl border border-border bg-surface-elevated p-6 shadow-sm"
      >
        <div>
          <h2
            id="customize-heading"
            className="text-xl font-semibold tracking-tight text-foreground"
          >
            Customizing for a new client project
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Test client palettes live across the entire library, then copy either
            the brand override or the full{" "}
            <code className="font-mono text-xs text-foreground">
              src/app/globals.css
            </code>
            .
          </p>
        </div>
        <ThemePresets globalsCss={globalsCss} />
      </section>
    </div>
  );
}
