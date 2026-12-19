import { Breadcrumbs } from "@/components/showcase/breadcrumbs";
import { CategoryNav } from "@/components/showcase/category-nav";
import { ComponentPreviewCard } from "@/components/showcase/component-preview-card";
import { EmptyState } from "@/components/showcase/empty-state";
import {
  LIBRARY_CATEGORIES,
  getCategoryCount,
  getItemsByCategory,
} from "@/registry";
import type { LibraryCategory } from "@/types";

interface CategoryPageViewProps {
  title: string;
  description: string;
  category: LibraryCategory;
  plannedPhase: string;
  emptyTitle: string;
  emptyDescription: string;
  plannedItems: string[];
}

export function CategoryPageView({
  title,
  description,
  category,
  plannedPhase,
  emptyTitle,
  emptyDescription,
  plannedItems,
}: CategoryPageViewProps) {
  const items = getItemsByCategory(category);
  const categories = LIBRARY_CATEGORIES.map((entry) => ({
    ...entry,
    count: getCategoryCount(entry.id),
  }));

  return (
    <div className="flex flex-col gap-8">
      <div className="space-y-4">
        <Breadcrumbs items={[{ label: "Overview", href: "/" }, { label: title }]} />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              {title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              {description}
            </p>
          </div>
          <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted-foreground">
            {items.length} {items.length === 1 ? "item" : "items"}
          </span>
        </div>
        <CategoryNav categories={categories} activeId={category} variant="pills" />
      </div>

      {items.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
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
          badge={`Planned ${plannedPhase}`}
          title={emptyTitle}
          description={emptyDescription}
          actionLabel="Back to Overview"
          actionHref="/"
        />
      )}

      {items.length === 0 && plannedItems.length > 0 && (
        <section className="rounded-xl border border-border bg-surface-elevated p-6 shadow-sm">
          <h2 className="text-sm font-semibold text-foreground">
            Planned items for {title}
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            These items are scheduled on the roadmap and are not implemented yet.
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {plannedItems.map((name) => (
              <li
                key={name}
                className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-muted-foreground"
              >
                {name}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
