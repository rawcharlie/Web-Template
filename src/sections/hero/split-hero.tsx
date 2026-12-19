import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export interface SplitHeroProps {
  badge?: string;
  title: string;
  description: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  highlights?: string[];
  media: ReactNode;
  reverse?: boolean;
  className?: string;
}

export function SplitHero({
  badge,
  title,
  description,
  primaryCta,
  secondaryCta,
  highlights = [],
  media,
  reverse = false,
  className,
}: SplitHeroProps) {
  return (
    <section
      className={cn(
        "@container w-full bg-surface-elevated px-5 py-12 @sm:px-6 @2xl:py-20",
        className
      )}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 @3xl:grid-cols-2 @3xl:gap-14">
        <div className={cn("min-w-0 space-y-5 @lg:space-y-6", reverse && "@3xl:order-2")}>
          {badge && <Badge variant="primary">{badge}</Badge>}
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-foreground @lg:text-4xl @4xl:text-5xl">
            {title}
          </h1>
          <p className="max-w-xl text-sm leading-7 text-muted-foreground @lg:text-base @4xl:text-lg">
            {description}
          </p>
          {(primaryCta || secondaryCta) && (
            <div className="flex flex-wrap items-center gap-3">
              {primaryCta && (
                <Link
                  href={primaryCta.href}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {primaryCta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-surface px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          )}
          {highlights.length > 0 && (
            <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-xs font-medium text-muted-foreground">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-success"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className={cn("min-w-0 w-full", reverse && "@3xl:order-1")}>{media}</div>
      </div>
    </section>
  );
}
