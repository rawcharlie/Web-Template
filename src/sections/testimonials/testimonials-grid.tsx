import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  rating?: number;
  avatarUrl?: string;
}

export interface TestimonialsGridProps {
  title: string;
  description?: string;
  items: TestimonialItem[];
  className?: string;
}

export function TestimonialsGrid({
  title,
  description,
  items,
  className,
}: TestimonialsGridProps) {
  return (
    <section className={cn("@container w-full bg-surface px-5 py-12 @sm:px-6 @2xl:py-16", className)}>
      <div className="mx-auto max-w-6xl space-y-8 @2xl:space-y-10">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground @lg:text-3xl">
            {title}
          </h2>
          {description && (
            <p className="text-sm leading-6 text-muted-foreground @lg:text-base">
              {description}
            </p>
          )}
        </div>

        <div className="grid gap-5 @xl:grid-cols-2 @4xl:grid-cols-3">
          {items.map((item) => (
            <figure
              key={`${item.author}-${item.role}`}
              className="flex flex-col justify-between gap-5 rounded-xl border border-border bg-surface-elevated p-6 shadow-sm"
            >
              <div className="space-y-3">
                {item.rating !== undefined && item.rating > 0 && (
                  <div
                    className="flex items-center gap-0.5 text-warning"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: Math.min(5, item.rating) }).map(
                      (_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-current"
                          aria-hidden="true"
                        />
                      )
                    )}
                  </div>
                )}
                <blockquote className="text-sm leading-6 text-foreground">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="flex items-center gap-3 border-t border-border pt-4">
                <Avatar src={item.avatarUrl} alt={item.author} size="sm" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {item.author}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {item.role}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
