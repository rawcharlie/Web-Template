"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SearchX } from "lucide-react";
import { ToastProvider } from "@/components/feedback/toast";
import { EmptyState } from "@/components/showcase/empty-state";
import { RegistryPreviewCard } from "@/components/showcase/registry-preview-card";
import { renderRegistryPreview } from "@/components/showcase/registry-preview-map";
import { SearchBar } from "@/components/showcase/search-bar";
import { cn } from "@/lib/utils";
import { filterAndRankItems } from "@/registry";
import type { LibraryCategory, LibraryItemMetadata } from "@/types";

type CategoryFilter = LibraryCategory | "all";

interface FilterOption {
  value: CategoryFilter;
  label: string;
}

const FILTER_OPTIONS: FilterOption[] = [
  { value: "all", label: "All" },
  { value: "ui", label: "UI" },
  { value: "forms", label: "Forms" },
  { value: "feedback", label: "Feedback" },
  { value: "navigation", label: "Navigation" },
];

interface RegistryExplorerProps {
  items: LibraryItemMetadata[];
  sourceMap: Record<string, string>;
  initialCategory?: CategoryFilter;
  showCategoryFilters?: boolean;
}

function RegistryExplorerInner({
  items,
  sourceMap,
  initialCategory = "all",
  showCategoryFilters = true,
  initialQuery = "",
  urlCategory,
}: RegistryExplorerProps & { initialQuery?: string; urlCategory?: CategoryFilter }) {
  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] =
    useState<CategoryFilter>(urlCategory ?? initialCategory);

  const normalized = query.trim().toLowerCase();
  const filtered = filterAndRankItems(items, query, activeCategory);

  const resetFilters = () => {
    setQuery("");
    setActiveCategory(initialCategory);
  };

  return (
    <ToastProvider>
      <div className="space-y-6">
        <div className="space-y-3">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder={showCategoryFilters ? "Search components" : `Search ${initialCategory}`}
          />

          {showCategoryFilters && (
            <div
              role="group"
              aria-label="Filter by category"
              className="flex flex-wrap items-center gap-2"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeCategory === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(option.value)}
                    className={cn(
                      "inline-flex items-center rounded-full border px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isActive
                        ? "border-primary bg-primary-muted text-primary"
                        : "border-border bg-surface text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No matching components found"
            description={
              normalized
                ? `No items matched "${query.trim()}" in the selected category.`
                : "No components have been registered in this category yet."
            }
            actionLabel="Reset filters"
            onAction={resetFilters}
          />
        ) : (
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,34rem),1fr))] items-start gap-6">
            {filtered.map((item) => (
              <RegistryPreviewCard
                key={item.id}
                className={
                  item.category === "navigation" || item.category === "sections"
                    ? "col-span-full"
                    : undefined
                }
                item={item}
                sourceCode={
                  sourceMap[item.id] ?? `// Source unavailable for ${item.sourcePath}`
                }
                preview={renderRegistryPreview(item.id)}
              />
            ))}
          </div>
        )}
      </div>
    </ToastProvider>
  );
}

function RegistryExplorerWithSearchParams(props: RegistryExplorerProps) {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const urlCategory = props.showCategoryFilters !== false
    ? FILTER_OPTIONS.find(({ value }) => value === searchParams.get("category"))?.value
    : undefined;
  return (
    <RegistryExplorerInner
      key={JSON.stringify([urlQuery, urlCategory])}
      {...props}
      initialQuery={urlQuery}
      urlCategory={urlCategory}
    />
  );
}

export function RegistryExplorer(props: RegistryExplorerProps) {
  return (
    <Suspense fallback={<RegistryExplorerInner {...props} />}>
      <RegistryExplorerWithSearchParams {...props} />
    </Suspense>
  );
}
