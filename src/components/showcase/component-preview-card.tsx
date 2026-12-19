import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { LibraryCategory } from "@/types";

interface ComponentPreviewCardProps {
  name: string;
  description: string;
  category: LibraryCategory;
  tags?: string[];
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}

export function ComponentPreviewCard({
  name,
  description,
  category,
  tags = [],
  children,
  footer,
  className,
}: ComponentPreviewCardProps) {
  return (
    <article
      className={cn(
        "flex flex-col overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-sm",
        className
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-5 py-4">
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold text-foreground">
            {name}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>
        <span className="inline-flex shrink-0 items-center rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-medium capitalize text-muted-foreground">
          {category}
        </span>
      </div>

      <div className="flex min-h-36 items-center justify-center bg-surface p-6">
        {children}
      </div>

      {(tags.length > 0 || footer) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-3">
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
          {footer}
        </div>
      )}
    </article>
  );
}
