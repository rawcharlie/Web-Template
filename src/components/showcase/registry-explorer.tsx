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
  { value: "sections", label: "Sections" },
  { value: "templates", label: "Templates" },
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
}: RegistryExplorerProps & { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] =
    useState<CategoryFilter>(initialCategory);

  const normalized = query.trim().toLowerCase();
  const filtered = filterAndRankItems(items, query, activeCategory);

  const getCount = (value: CategoryFilter) =>
    value === "all"
      ? items.length
      : items.filter((item) => item.category === value).length;

  const resetFilters = () => {
    setQuery("");
    setActiveCategory(initialCategory);
  };

  return (
    <ToastProvider>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 rounded-xl border border-border bg-surface-elevated p-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="w-full sm:max-w-md">
              <SearchBar
                value={query}
                onChange={setQuery}
                placeholder="Search by name, category, description, or tag..."
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Showing{" "}
              <span className="font-mono font-medium text-foreground">
                {filtered.length}
              </span>{" "}
              of{" "}
              <span className="font-mono font-medium text-foreground">
                {items.length}
              </span>{" "}
              registered {items.length === 1 ? "item" : "items"}
            </p>
          </div>

          {showCategoryFilters && (
            <div
              role="group"
              aria-label="Filter by category"
              className="flex flex-wrap items-center gap-2"
            >
              {FILTER_OPTIONS.map((option) => {
                const count = getCount(option.value);
                const isActive = activeCategory === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(option.value)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isActive
                        ? "border-primary bg-primary-muted text-primary"
                        : "border-border bg-surface text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <span>{option.label}</span>
                    <span className="rounded-full bg-background/70 px-1.5 py-0.5 font-mono text-[11px] tabular-nums">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={SearchX}
            badge="0 matches"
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
          <div className="grid gap-6">
            {filtered.map((item) => (
              <RegistryPreviewCard
                key={item.id}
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
  return (
    <RegistryExplorerInner key={urlQuery} {...props} initialQuery={urlQuery} />
  );
}

export function RegistryExplorer(props: RegistryExplorerProps) {
  return (
    <Suspense fallback={<RegistryExplorerInner {...props} />}>
      <RegistryExplorerWithSearchParams {...props} />
    </Suspense>
  );
}
