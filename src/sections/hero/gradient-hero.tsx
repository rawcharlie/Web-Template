import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface GradientHeroProps {
  eyebrow?: string;
  title: string;
  description: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  previewSlot?: ReactNode;
  className?: string;
}

export function GradientHero({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  previewSlot,
  className,
}: GradientHeroProps) {
  return (
    <section
      className={cn(
        "@container relative w-full overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 px-5 py-16 text-white @sm:px-6 @2xl:py-24",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/25 blur-3xl"
      />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
        {eyebrow && (
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-blue-100 backdrop-blur-xs">
            {eyebrow}
          </span>
        )}
        <h1 className="text-balance text-3xl font-semibold tracking-tight @lg:text-5xl @4xl:text-6xl">
          {title}
        </h1>
        <p className="max-w-2xl text-sm leading-7 text-slate-300 @lg:text-lg">
          {description}
        </p>
        {(primaryCta || secondaryCta) && (
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {primaryCta && (
              <Link
                href={primaryCta.href}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-white px-6 text-sm font-medium text-slate-950 shadow-sm transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="inline-flex h-11 items-center justify-center rounded-lg border border-white/25 bg-white/10 px-6 text-sm font-medium text-white backdrop-blur-xs transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
        )}
        {previewSlot && (
          <div className="mt-8 w-full overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-2 shadow-lg backdrop-blur-xs">
            {previewSlot}
          </div>
        )}
      </div>
    </section>
  );
}
