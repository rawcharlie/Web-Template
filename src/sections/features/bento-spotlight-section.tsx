"use client";

import { Layers, ShieldCheck, Sparkles, Zap } from "lucide-react";

export interface BentoSpotlightSectionProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}

export function BentoSpotlightSection({
  eyebrow = "Platform Architecture",
  title = "Everything you need to craft standout web products",
  subtitle = "Modular sections, synchronized design tokens, and production-ready exports in one place.",
}: BentoSpotlightSectionProps) {
  return (
    <section className="@container w-full bg-background px-4 py-12 text-foreground sm:px-6">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="max-w-2xl space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-muted px-3 py-1 text-xs font-semibold text-primary">
            <Sparkles className="size-3.5" aria-hidden="true" />
            {eyebrow}
          </span>
          <h2 className="text-2xl font-semibold tracking-tight @xl:text-3xl">
            {title}
          </h2>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>

        <div className="grid gap-4 @xl:grid-cols-6">
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-6 @xl:col-span-4">
            <div className="flex items-center justify-between gap-2">
              <span className="grid size-10 place-items-center rounded-xl bg-primary-muted text-primary">
                <Zap className="size-5" aria-hidden="true" />
              </span>
              <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                Zero runtime lock-in
              </span>
            </div>
            <div className="mt-8 space-y-1.5">
              <h3 className="text-lg font-semibold">
                Real-Time Playground &amp; Codegen
              </h3>
              <p className="text-sm text-muted-foreground">
                Tune animation timings, brand hex colors, and typography scales
                live before copying clean TypeScript JSX.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-6 @xl:col-span-2">
            <span className="grid size-10 place-items-center rounded-xl bg-primary-muted text-primary">
              <ShieldCheck className="size-5" aria-hidden="true" />
            </span>
            <div className="mt-8 space-y-1.5">
              <h3 className="text-lg font-semibold">WCAG &amp; Motion Safe</h3>
              <p className="text-sm text-muted-foreground">
                Keyboard focus traps and reduced-motion fallbacks built in.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-6 @xl:col-span-3">
            <span className="grid size-10 place-items-center rounded-xl bg-primary-muted text-primary">
              <Layers className="size-5" aria-hidden="true" />
            </span>
            <div className="mt-6 space-y-1.5">
              <h3 className="text-lg font-semibold">Visual Studio Canvas</h3>
              <p className="text-sm text-muted-foreground">
                Drag, reorder, edit inline, and sync straight to local folders.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-border bg-primary p-6 text-primary-foreground @xl:col-span-3">
            <p className="font-mono text-xs uppercase tracking-wider opacity-80">
              Production Ready
            </p>
            <div className="mt-6 space-y-1">
              <p className="text-3xl font-semibold tracking-tight">100%</p>
              <p className="text-sm opacity-90">
                Portable Next.js + Tailwind v4 starter bundles with SEO routes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
