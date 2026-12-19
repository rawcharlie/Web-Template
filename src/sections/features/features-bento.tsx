import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface BentoFeatureItem {
  title: string;
  description: string;
  icon?: ReactNode;
  span?: "normal" | "wide";
}

export interface FeaturesBentoProps {
  title: string;
  description?: string;
  items: BentoFeatureItem[];
  className?: string;
}

export function FeaturesBento({
  title,
  description,
  items,
  className,
}: FeaturesBentoProps) {
  return (
    <section className={cn("@container w-full bg-surface px-5 py-12 @sm:px-6 @2xl:py-16", className)}>
      <div className="mx-auto max-w-6xl space-y-8 @2xl:space-y-10">
        <div className="mx-auto max-w-2xl space-y-2 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground @lg:text-3xl">
            {title}
          </h2>
          {description && (
            <p className="text-sm leading-6 text-muted-foreground @lg:text-base">
              {description}
            </p>
          )}
        </div>

        <div className="grid gap-4 @3xl:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.title}
              className={cn(
                "flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface-elevated p-5 shadow-sm @lg:p-6",
                item.span === "wide" && "@3xl:col-span-2"
              )}
            >
              {item.icon && (
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-primary-muted text-primary">
                  {item.icon}
                </div>
              )}
              <div className="space-y-1.5">
                <h3 className="text-base font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
