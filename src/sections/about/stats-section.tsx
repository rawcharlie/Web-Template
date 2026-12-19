import { cn } from "@/lib/utils";

export interface StatItem {
  value: string;
  label: string;
  description?: string;
}

export interface StatsSectionProps {
  title?: string;
  description?: string;
  stats: StatItem[];
  className?: string;
}

export function StatsSection({
  title,
  description,
  stats,
  className,
}: StatsSectionProps) {
  return (
    <section className={cn("@container w-full bg-surface px-5 py-12 @sm:px-6 @2xl:py-16", className)}>
      <div className="mx-auto max-w-6xl space-y-8 @2xl:space-y-10">
        {(title || description) && (
          <div className="max-w-2xl space-y-2">
            {title && (
              <h2 className="text-2xl font-semibold tracking-tight text-foreground @lg:text-3xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="text-sm leading-6 text-muted-foreground @lg:text-base">
                {description}
              </p>
            )}
          </div>
        )}

        <dl className="grid gap-4 @lg:grid-cols-2 @4xl:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-surface-elevated p-6 shadow-sm"
            >
              <dt className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </dt>
              <dd className="mt-2 text-3xl font-semibold tracking-tight text-foreground tabular-nums">
                {stat.value}
              </dd>
              {stat.description && (
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  {stat.description}
                </p>
              )}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
