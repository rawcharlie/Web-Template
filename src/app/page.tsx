import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Component,
  LayoutTemplate,
  PanelsTopLeft,
  Sparkles,
} from "lucide-react";
import { CategoryNav } from "@/components/showcase/category-nav";
import { ComponentPreviewCard } from "@/components/showcase/component-preview-card";
import { EmptyState } from "@/components/showcase/empty-state";
import { OverviewSearch } from "@/components/showcase/overview-search";
import {
  LIBRARY_CATEGORIES,
  getCategoryCount,
  getFeaturedItemsByCategory,
  getRecentItems,
  getTotalItemCount,
} from "@/registry";

export default function HomePage() {
  const totalCount = getTotalItemCount();
  const categories = LIBRARY_CATEGORIES.map((category) => ({
    ...category,
    count: getCategoryCount(category.id),
  }));
  const recentItems = getRecentItems(4);
  const featuredSections = getFeaturedItemsByCategory("sections", 3);
  const featuredTemplates = getFeaturedItemsByCategory("templates", 3);

  return (
    <div className="flex flex-col gap-10">
      <section className="rounded-2xl border border-border bg-surface-elevated p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-primary-muted px-3 py-1 text-xs font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            WebCraft UI — Reusable Library Ready
          </span>
          <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted-foreground">
            {totalCount} registered {totalCount === 1 ? "item" : "items"}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          WebCraft UI
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">
          A personal library of reusable Next.js components, website sections,
          and complete templates. Browse categories, inspect design tokens, and
          copy standalone source code into client projects without dashboard
          dependencies.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/components"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Browse Components
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/design-system"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            View Design System
          </Link>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="h-16 rounded-xl border border-border bg-surface animate-pulse" />
        }
      >
        <OverviewSearch totalCount={totalCount} />
      </Suspense>

      <section aria-labelledby="categories-heading" className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2
              id="categories-heading"
              className="text-xl font-semibold tracking-tight text-foreground"
            >
              Browse by category
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Live counts calculated directly from the component registry.
            </p>
          </div>
        </div>
        <CategoryNav categories={categories} />
      </section>

      <section aria-labelledby="recent-heading" className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2
              id="recent-heading"
              className="text-xl font-semibold tracking-tight text-foreground"
            >
              Recently added components
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Newest entries registered in WebCraft UI.
            </p>
          </div>
          <Link
            href="/components"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          >
            View all
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {recentItems.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {recentItems.map((item) => (
              <ComponentPreviewCard
                key={item.id}
                name={item.name}
                description={item.description}
                category={item.category}
                tags={item.tags}
              >
                <code className="rounded-md bg-muted px-2.5 py-1 font-mono text-xs text-foreground">
                  {item.sourcePath}
                </code>
              </ComponentPreviewCard>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Component}
            badge="Planned Phase 3"
            title="No components registered yet"
            description="Phase 3 will introduce 20 reusable UI components starting with Button, followed by form and feedback primitives."
            actionLabel="Open UI Components"
            actionHref="/components"
          />
        )}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="featured-sections-heading" className="space-y-4">
          <div className="flex items-end justify-between gap-4">
            <h2
              id="featured-sections-heading"
              className="text-xl font-semibold tracking-tight text-foreground"
            >
              Featured sections
            </h2>
            <Link
              href="/sections"
              className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              Explore
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {featuredSections.length > 0 ? (
            <div className="grid gap-4">
              {featuredSections.map((item) => (
                <ComponentPreviewCard
                  key={item.id}
                  name={item.name}
                  description={item.description}
                  category={item.category}
                  tags={item.tags}
                >
                  <code className="rounded-md bg-muted px-2.5 py-1 font-mono text-xs text-foreground">
                    {item.sourcePath}
                  </code>
                </ComponentPreviewCard>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={PanelsTopLeft}
              badge="Planned Phase 6"
              title="Website sections coming soon"
              description="Hero, about, services, features, pricing, testimonials, FAQ, and contact blocks will appear here once built."
              actionLabel="View Sections"
              actionHref="/sections"
            />
          )}
        </section>

        <section aria-labelledby="featured-templates-heading" className="space-y-4">
          <div className="flex items-end justify-between gap-4">
            <h2
              id="featured-templates-heading"
              className="text-xl font-semibold tracking-tight text-foreground"
            >
              Featured templates
            </h2>
            <Link
              href="/templates"
              className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              Explore
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {featuredTemplates.length > 0 ? (
            <div className="grid gap-4">
              {featuredTemplates.map((item) => (
                <ComponentPreviewCard
                  key={item.id}
                  name={item.name}
                  description={item.description}
                  category={item.category}
                  tags={item.tags}
                >
                  <code className="rounded-md bg-muted px-2.5 py-1 font-mono text-xs text-foreground">
                    {item.sourcePath}
                  </code>
                </ComponentPreviewCard>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={LayoutTemplate}
              badge="Planned Phase 7"
              title="Website templates coming soon"
              description="Complete layouts for dental clinic, homestay/hotel, developer portfolio, SaaS, business, and e-commerce projects will be listed here."
              actionLabel="View Templates"
              actionHref="/templates"
            />
          )}
        </section>
      </div>
    </div>
  );
}
