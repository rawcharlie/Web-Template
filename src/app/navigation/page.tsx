import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/showcase/breadcrumbs";
import { CategoryNav } from "@/components/showcase/category-nav";
import { RegistryExplorer } from "@/components/showcase/registry-explorer";
import {
  LIBRARY_CATEGORIES,
  getCategoryCount,
  getItemsByCategory,
} from "@/registry";
import { getRegistrySourceMap } from "@/registry/source-loader";

export const metadata: Metadata = {
  title: "Navigation",
  description: "Reusable navbars, drawers, breadcrumbs, pagination, and footers.",
};

export default async function NavigationPage() {
  const navItems = getItemsByCategory("navigation");
  const sourceMap = await getRegistrySourceMap(navItems);
  const categories = LIBRARY_CATEGORIES.map((entry) => ({
    ...entry,
    count: getCategoryCount(entry.id),
  }));

  return (
    <div className="flex flex-col gap-8">
      <div className="space-y-4">
        <Breadcrumbs
          items={[{ label: "Overview", href: "/" }, { label: "Navigation" }]}
        />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Navigation
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              Configurable navbars, sidebars, breadcrumbs, pagination controls,
              and footers with typed content props and keyboard accessibility.
            </p>
          </div>
          <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted-foreground">
            {navItems.length} {navItems.length === 1 ? "item" : "items"}
          </span>
        </div>
        <CategoryNav
          categories={categories}
          activeId="navigation"
          variant="pills"
        />
      </div>

      <RegistryExplorer
        items={navItems}
        sourceMap={sourceMap}
        initialCategory="navigation"
        showCategoryFilters={false}
      />
    </div>
  );
}
