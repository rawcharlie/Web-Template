import { StylePreview } from "@/components/showcase/style-preview";
import { Suspense } from "react";
import Link from "next/link";
import {
  LayoutTemplate,
  Palette,
  PanelsTopLeft,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { CategoryNav } from "@/components/showcase/category-nav";
import { OverviewSearch } from "@/components/showcase/overview-search";
import {
  LIBRARY_CATEGORIES,
  getCategoryCount,
  getSectionCount,
  getTotalItemCount,
} from "@/registry";

export default function HomePage() {
  const totalItems = getTotalItemCount();
  const templateCount = getCategoryCount("templates");
  const categories = LIBRARY_CATEGORIES.map((category) => ({
    ...category,
    href:
      category.href === "/components"
        ? `${category.href}?category=${category.id}`
        : category.href,
    count:
      category.id === "sections"
        ? getSectionCount(false)
        : getCategoryCount(category.id),
  }));

  const sections = categories.find((c) => c.id === "sections");
  if (sections)
    categories.splice(categories.indexOf(sections) + 1, 0, {
      ...sections,
      name: "Application UI",
      href: "/application-ui",
      count: getSectionCount(true),
    });
  const browse = (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold tracking-tight">Categories</h2>
        <span className="font-mono text-xs text-muted-foreground">
          {totalItems} total components &amp; blocks
        </span>
      </div>
      <CategoryNav categories={categories} />
    </section>
  );

  return (
    <div className="w-full min-w-0 space-y-6 text-foreground">
      <section className="relative overflow-hidden rounded-2xl border border-border bg-surface-elevated p-6 shadow-sm sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
        />
        <div className="relative grid items-center gap-6 xl:grid-cols-[1.1fr_1fr]">
          <div className="max-w-2xl space-y-5">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-primary">
                <Sparkles className="size-3.5" aria-hidden="true" />
                WebCraft UI · Open Component &amp; Studio Suite
              </span>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Build a site you can take with you.
              </h1>
              <p className="text-sm leading-6 text-muted-foreground sm:text-base">
                Choose from {totalItems} library items, shape your pages in
                Studio and export an editable Next.js project.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/playground"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <SlidersHorizontal size={16} aria-hidden="true" />
                Open Playground
              </Link>
              <Link
                href="/studio"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <PanelsTopLeft size={16} aria-hidden="true" />
                Launch Studio
              </Link>
            </div>
          </div>
          <StylePreview />
        </div>
        <div className="relative mt-6 grid gap-3 border-t border-border pt-5 sm:grid-cols-3">
          <Link
            href="/templates"
            className="group flex items-center gap-3 rounded-xl border border-border bg-surface p-3.5 transition-colors hover:border-primary/60 hover:bg-primary-muted/40"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary-muted text-primary">
              <LayoutTemplate className="size-4" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold group-hover:text-primary">
                {templateCount} Website Templates
              </span>
              <span className="block truncate text-xs text-muted-foreground">
                Full previews &amp; runnable ZIP exports
              </span>
            </span>
          </Link>
          <Link
            href="/design-system"
            className="group flex items-center gap-3 rounded-xl border border-border bg-surface p-3.5 transition-colors hover:border-primary/60 hover:bg-primary-muted/40"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary-muted text-primary">
              <Palette className="size-4" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold group-hover:text-primary">
                Design System &amp; Tokens
              </span>
              <span className="block truncate text-xs text-muted-foreground">
                Live presets, hex kits &amp; starter builder
              </span>
            </span>
          </Link>
          <Link
            href="/text-animations"
            className="group flex items-center gap-3 rounded-xl border border-border bg-surface p-3.5 transition-colors hover:border-primary/60 hover:bg-primary-muted/40"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary-muted text-primary">
              <Sparkles className="size-4" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold group-hover:text-primary">
                Motion &amp; Shaders
              </span>
              <span className="block truncate text-xs text-muted-foreground">
                Text animations, canvas backgrounds &amp; FX
              </span>
            </span>
          </Link>
        </div>
      </section>

      <Suspense
        fallback={
          <>
            <div className="h-10" />
            {browse}
          </>
        }
      >
        <OverviewSearch>{browse}</OverviewSearch>
      </Suspense>
    </div>
  );
}
