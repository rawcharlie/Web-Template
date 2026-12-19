import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface ServiceItem {
  title: string;
  description: string;
  icon?: ReactNode;
  meta?: string;
}

export interface ServicesGridProps {
  eyebrow?: string;
  title: string;
  description?: string;
  services: ServiceItem[];
  columns?: 2 | 3 | 4;
  className?: string;
}

export function ServicesGrid({
  eyebrow,
  title,
  description,
  services,
  columns = 3,
  className,
}: ServicesGridProps) {
  const gridCols =
    columns === 2
      ? "@xl:grid-cols-2"
      : columns === 4
        ? "@xl:grid-cols-2 @4xl:grid-cols-4"
        : "@xl:grid-cols-2 @4xl:grid-cols-3";

  return (
    <section
      className={cn("@container w-full bg-surface-elevated px-5 py-12 @sm:px-6 @2xl:py-16", className)}
    >
      <div className="mx-auto max-w-6xl space-y-8 @2xl:space-y-10">
        <div className="max-w-2xl space-y-2">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              {eyebrow}
            </p>
          )}
          <h2 className="text-2xl font-semibold tracking-tight text-foreground @lg:text-3xl">
            {title}
          </h2>
          {description && (
            <p className="text-sm leading-6 text-muted-foreground @lg:text-base">
              {description}
            </p>
          )}
        </div>

        <div className={cn("grid gap-5", gridCols)}>
          {services.map((service) => (
            <article
              key={service.title}
              className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              {service.icon && (
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-primary-muted text-primary">
                  {service.icon}
                </div>
              )}
              <h3 className="text-base font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="flex-1 text-sm leading-6 text-muted-foreground">
                {service.description}
              </p>
              {service.meta && (
                <p className="pt-2 text-xs font-medium text-primary">
                  {service.meta}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
