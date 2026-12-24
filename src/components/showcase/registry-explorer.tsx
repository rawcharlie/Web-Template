"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SearchX } from "lucide-react";
import { ToastProvider } from "@/components/feedback/toast";
import { EmptyState } from "@/components/showcase/empty-state";
import { RegistryPreviewCard } from "@/components/showcase/registry-preview-card";
import { renderRegistryPreview } from "@/components/showcase/registry-preview-map";
import { SearchBar } from "@/components/showcase/search-bar";
import {EffectGallery} from "./text-gallery";
import { SectionGallery } from "./section-gallery";
import { SectionFilters, sectionType } from "./section-filters";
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
  const sections = initialCategory === "sections";
  const interactive = initialCategory === "interactive";
  const [type, setType] = useState("All");
  const [interactiveKind, setInteractiveKind] = useState<"all" | "card" | "button">("all");
  const results = filterAndRankItems(items, query, activeCategory);
  const filtered =
    sections && type !== "All"
      ? results.filter((item) => sectionType(item.id) === type)
      : interactive && interactiveKind !== "all"
        ? results.filter((item) => item.id.endsWith(`-${interactiveKind}`))
        : results;

  const resetFilters = () => {
    setQuery("");
    setType("All");
    setInteractiveKind("all");
    setActiveCategory(initialCategory);
  };

  return (
    <ToastProvider>
      <div className="space-y-6">
        <div className="space-y-3">
          <SearchBar
            value={query}
            onChange={(text) => {setQuery(text); if (sections) setType("All");}}
            placeholder={sections ? "Search sections, e.g. pricing" : showCategoryFilters ? "Search components" : `Search ${initialCategory}`}
          />
          {sections && <SectionFilters items={results} value={type} onChange={setType} />}
          {interactive && (
            <div
              role="group"
              aria-label="Filter interactive components"
              className="flex flex-wrap items-center gap-2"
            >
              {(
                [
                  { value: "all", label: `All (${results.length})` },
                  {
                    value: "card",
                    label: `Interactive Cards (${results.filter((i) => i.id.endsWith("-card")).length})`,
                  },
                  {
                    value: "button",
                    label: `Premium Buttons (${results.filter((i) => i.id.endsWith("-button")).length})`,
                  },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={interactiveKind === opt.value}
                  onClick={() => setInteractiveKind(opt.value)}
                  className={cn(
                    "inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    interactiveKind === opt.value
                      ? "border-primary bg-primary-muted text-primary"
                      : "border-border bg-surface text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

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
            title={sections ? "No matching sections" : "No matching components found"}
            description={
              normalized
                ? `No items matched "${query.trim()}" in the selected category.`
                : "No components have been registered in this category yet."
            }
            actionLabel="Reset filters"
            onAction={resetFilters}
          />
        ) : initialCategory === "text" ||
          initialCategory === "backgrounds" ||
          initialCategory === "interactive" ||
          initialCategory === "effects" ||
          initialCategory === "galleries" ||
          initialCategory === "motion" ||
          initialCategory === "3d" ? (
          <EffectGallery items={filtered} sourceMap={sourceMap} />
        ) : sections ? (
          <SectionGallery items={filtered} sourceMap={sourceMap} />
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
