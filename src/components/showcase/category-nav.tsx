import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { NavIcon } from "@/components/showcase/nav-icon";
import type { LibraryCategoryMeta } from "@/types";

interface CategoryNavProps {
  categories: Array<LibraryCategoryMeta & { count: number }>;
  activeId?: string;
  variant?: "cards" | "pills";
  className?: string;
}

export function CategoryNav({
  categories,
  activeId,
  variant = "cards",
  className,
}: CategoryNavProps) {
  if (variant === "pills") {
    return (
      <nav
        aria-label="Categories"
        className={cn("flex flex-wrap items-center gap-2", className)}
      >
        {categories.map((category) => {
          const isActive = activeId === category.id;
          return (
            <Link
              key={category.id}
              href={category.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isActive
                  ? "border-primary bg-primary-muted text-primary"
                  : "border-border bg-surface-elevated text-foreground hover:bg-muted"
              )}
            >
              <NavIcon icon={category.icon} className="h-3.5 w-3.5" />
              <span>{category.name}</span>
              <span className="rounded-full bg-muted px-1.5 py-0.5 font-mono text-xs text-muted-foreground">
                {category.count}
              </span>
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <div className={cn("grid gap-4 sm:grid-cols-2 xl:grid-cols-3", className)}>
      {categories.map((category) => (
        <Link
          key={category.id}
          href={category.href}
          className="group flex flex-col justify-between rounded-xl border border-border bg-surface-elevated p-5 shadow-sm transition-all hover:border-border-strong hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-primary-muted text-primary">
                <NavIcon icon={category.icon} className="h-5 w-5" />
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                aria-hidden="true"
              />
            </div>
            <div>
              <h3 className="text-base font-semibold text-foreground">
                {category.name}
              </h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                {category.description}
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs">
            <span className="font-medium text-foreground">
              {category.count} {category.count === 1 ? "item" : "items"}
            </span>
            <span className="text-muted-foreground">
              {category.count === 0 ? `Planned ${category.plannedPhase}` : "Browse"}
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
