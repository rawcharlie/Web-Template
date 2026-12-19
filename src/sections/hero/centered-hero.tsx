import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export interface CenteredHeroProps {
  badge?: string;
  title: string;
  description: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  className?: string;
}

export function CenteredHero({
  badge,
  title,
  description,
  primaryCta,
  secondaryCta,
  className,
}: CenteredHeroProps) {
  return (
    <section
      className={cn(
        "@container w-full bg-surface-elevated px-5 py-16 text-center @sm:px-6 @2xl:py-24",
        className
      )}
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
        {badge && <Badge variant="primary">{badge}</Badge>}
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-foreground @lg:text-5xl @4xl:text-6xl">
          {title}
        </h1>
        <p className="max-w-2xl text-sm leading-7 text-muted-foreground @lg:text-lg">
          {description}
        </p>
        {(primaryCta || secondaryCta) && (
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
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
      </div>
    </section>
  );
}
