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
  title: "Website Sections",
  description:
    "Reusable hero, about, services, features, pricing, testimonials, FAQ, and contact sections.",
};

export default async function SectionsPage() {
  const sectionItems = getItemsByCategory("sections");
  const sourceMap = await getRegistrySourceMap(sectionItems);
  const categories = LIBRARY_CATEGORIES.map((entry) => ({
    ...entry,
    count: getCategoryCount(entry.id),
  }));

  return (
    <div className="flex flex-col gap-8">
      <div className="space-y-4">
        <Breadcrumbs
          items={[{ label: "Overview", href: "/" }, { label: "Website Sections" }]}
        />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Website Sections
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              Configurable, responsive sections assembled from reusable UI and
              form components with typed props and zero client-specific branding.
            </p>
          </div>
          <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted-foreground">
            {sectionItems.length} {sectionItems.length === 1 ? "item" : "items"}
          </span>
        </div>
        <CategoryNav categories={categories} activeId="sections" variant="pills" />
      </div>

      <RegistryExplorer
        items={sectionItems}
        sourceMap={sourceMap}
        initialCategory="sections"
        showCategoryFilters={false}
      />
    </div>
  );
}
