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
  title: "Forms",
  description: "Accessible form inputs and controls in WebCraft UI.",
};

export default async function FormsPage() {
  const formItems = getItemsByCategory("forms");
  const sourceMap = await getRegistrySourceMap(formItems);
  const categories = LIBRARY_CATEGORIES.map((entry) => ({
    ...entry,
    count: getCategoryCount(entry.id),
  }));

  return (
    <div className="flex flex-col gap-8">
      <div className="space-y-4">
        <Breadcrumbs
          items={[{ label: "Overview", href: "/" }, { label: "Forms" }]}
        />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Forms
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              Accessible inputs, selection controls, validation states, and
              toggles built with native HTML semantics and semantic design tokens.
            </p>
          </div>
          <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted-foreground">
            {formItems.length} {formItems.length === 1 ? "item" : "items"}
          </span>
        </div>
        <CategoryNav categories={categories} activeId="forms" variant="pills" />
      </div>

      <RegistryExplorer
        items={formItems}
        sourceMap={sourceMap}
        initialCategory="forms"
        showCategoryFilters={false}
      />
    </div>
  );
}
