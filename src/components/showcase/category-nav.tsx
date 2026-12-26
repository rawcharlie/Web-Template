import Link from "next/link";

import { NavIcon } from "@/components/showcase/nav-icon";
import type { LibraryCategoryMeta } from "@/types";

interface CategoryNavProps {
  categories: Array<LibraryCategoryMeta & { count: number }>;
}

export function CategoryNav({ categories }: CategoryNavProps) {
  return (
    <nav
      aria-label="Categories"
      className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
    >
      {categories.map((category) => (
        <Link
          key={category.href}
          href={category.href}
          className="flex items-center gap-3 rounded-xl border border-border bg-surface-elevated p-4 transition-colors hover:border-primary hover:bg-primary-muted focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary-muted text-primary">
            <NavIcon icon={category.icon} className="size-5" />
          </span>
          <span className="flex-1 text-sm font-medium">{category.name}</span>
          <span className="text-xs tabular-nums text-muted-foreground">
            {category.count}
            <span className="sr-only"> items</span>
          </span>
        </Link>
      ))}
    </nav>
  );
}
