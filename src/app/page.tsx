import { Suspense } from "react";
import { CategoryNav } from "@/components/showcase/category-nav";
import { OverviewSearch } from "@/components/showcase/overview-search";
import { LIBRARY_CATEGORIES, getCategoryCount } from "@/registry";

export default function HomePage() {
  const categories = LIBRARY_CATEGORIES.map((category) => ({
    ...category,
    href: category.href === "/components"
      ? `${category.href}?category=${category.id}`
      : category.href,
    count: getCategoryCount(category.id),
  }));

  const browse = (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold tracking-tight">Categories</h2>
      <CategoryNav categories={categories} />
    </section>
  );

  return (
    <div className="w-full min-w-0 space-y-6 text-foreground">
      <h1 className="text-3xl font-semibold tracking-tight">Library overview</h1>
      <Suspense fallback={<><div className="h-10" />{browse}</>}>
        <OverviewSearch>{browse}</OverviewSearch>
      </Suspense>
    </div>
  );
}
