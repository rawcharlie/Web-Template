"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { SearchBar } from "@/components/showcase/search-bar";
import {
  LIBRARY_CATEGORIES,
  getItemHref,
  getRecentItems,
  searchLibraryItems,
} from "@/registry";

const recent = getRecentItems(4);

function SearchPanel({
  initialQuery,
  children,
}: {
  initialQuery: string;
  children: ReactNode;
}) {
  const [query, setQuery] = useState(initialQuery);
  const trimmed = query.trim();
  const items = trimmed ? searchLibraryItems(trimmed) : recent;

  return (
    <>
      <SearchBar value={query} onChange={setQuery} placeholder="Search the library" />
      {!trimmed && children}
      <section className="space-y-3">
        <h2 aria-live="polite" className="text-lg font-semibold tracking-tight">
          {trimmed
            ? `${items.length} ${items.length === 1 ? "result" : "results"}`
            : "Recently added"}
        </h2>
        {items.length ? (
          <ul className="divide-y divide-border rounded-xl border border-border bg-surface-elevated">
            {items.map((item) => (
              <li key={item.id}>
                <Link
                  href={getItemHref(item)}
                  className="group flex items-center gap-4 rounded-lg px-4 py-3 text-sm hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <span className="font-medium group-hover:text-primary">{item.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {LIBRARY_CATEGORIES.find((category) => category.id === item.category)?.name}
                    </span>
                  </span>
                  <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">
            {trimmed ? "Try another name or clear the search to browse categories." : "No recent additions."}
          </p>
        )}
      </section>
    </>
  );
}

export function OverviewSearch({ children }: { children: ReactNode }) {
  const initialQuery = useSearchParams().get("q") ?? "";
  return (
    <SearchPanel key={initialQuery} initialQuery={initialQuery}>
      {children}
    </SearchPanel>
  );
}
