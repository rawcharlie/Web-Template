"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, SearchX } from "lucide-react";
import { ComponentPreviewCard } from "@/components/showcase/component-preview-card";
import { EmptyState } from "@/components/showcase/empty-state";
import { SearchBar } from "@/components/showcase/search-bar";
import { getItemHref, searchLibraryItems } from "@/registry";

interface OverviewSearchProps {
  totalCount: number;
}

function SearchPanel({
  initialQuery,
  totalCount,
}: {
  initialQuery: string;
  totalCount: number;
}) {
  const [query, setQuery] = useState(initialQuery);
  const trimmed = query.trim();
  const results = trimmed ? searchLibraryItems(trimmed) : [];

  return (
    <section aria-labelledby="library-search-heading" className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2
            id="library-search-heading"
            className="text-sm font-semibold text-foreground"
          >
            Search the library
          </h2>
          <p className="text-xs text-muted-foreground">
            Filter by component name, category, description, or tag. Currently{" "}
            {totalCount} registered {totalCount === 1 ? "item" : "items"}.
          </p>
        </div>
        <div className="w-full sm:max-w-md">
          <SearchBar value={query} onChange={setQuery} />
        </div>
      </div>

      {trimmed && results.length === 0 && (
        <EmptyState
          icon={SearchX}
          badge="0 matches"
          title={`No results for "${trimmed}"`}
          description={
            totalCount === 0
              ? "The registry is empty during Phase 2 while the dashboard shell is set up. Reusable UI components will be indexed starting in Phase 3."
              : "Try another keyword, category name, or tag."
          }
          actionLabel="Clear search"
          onAction={() => setQuery("")}
        />
      )}

      {trimmed && results.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2">
          {results.map((item) => (
            <ComponentPreviewCard
              key={item.id}
              name={item.name}
              description={item.description}
              category={item.category}
              tags={item.tags}
              footer={
                <Link
                  href={getItemHref(item)}
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  {item.category === "templates" ? "Open preview" : "Preview & code"}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              }
            >
              <code className="rounded-md bg-muted px-2.5 py-1 font-mono text-xs text-foreground">
                {item.sourcePath}
              </code>
            </ComponentPreviewCard>
          ))}
        </div>
      )}
    </section>
  );
}

export function OverviewSearch({ totalCount }: OverviewSearchProps) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  return (
    <SearchPanel
      key={initialQuery}
      initialQuery={initialQuery}
      totalCount={totalCount}
    />
  );
}
