"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export interface PricingTier {
  name: string;
  description: string;
  monthlyPrice: string;
  yearlyPrice: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
  badge?: string;
}

export interface PricingTiersProps {
  title: string;
  description?: string;
  tiers: PricingTier[];
  showBillingToggle?: boolean;
  className?: string;
}

export function PricingTiers({
  title,
  description,
  tiers,
  showBillingToggle = true,
  className,
}: PricingTiersProps) {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  return (
    <section
      className={cn("@container w-full bg-surface-elevated px-5 py-12 @sm:px-6 @2xl:py-16", className)}
    >
      <div className="mx-auto max-w-6xl space-y-8 @2xl:space-y-10">
        <div className="mx-auto max-w-2xl space-y-4 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground @lg:text-3xl">
            {title}
          </h2>
          {description && (
            <p className="text-sm leading-6 text-muted-foreground @lg:text-base">
              {description}
            </p>
          )}
          {showBillingToggle && (
            <div
              role="group"
              aria-label="Billing cycle"
              className="inline-flex items-center rounded-lg border border-border bg-muted p-1"
            >
              <button
                type="button"
                aria-pressed={billing === "monthly"}
                onClick={() => setBilling("monthly")}
                className={cn(
                  "rounded-md px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  billing === "monthly"
                    ? "bg-surface-elevated text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                Monthly
              </button>
              <button
                type="button"
                aria-pressed={billing === "yearly"}
                onClick={() => setBilling("yearly")}
                className={cn(
                  "rounded-md px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  billing === "yearly"
                    ? "bg-surface-elevated text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                Yearly
              </button>
            </div>
          )}
        </div>

        <div className="grid gap-6 @4xl:grid-cols-3">
          {tiers.map((tier) => (
            <article
              key={tier.name}
              className={cn(
                "flex flex-col rounded-2xl border p-6 shadow-sm",
                tier.highlighted
                  ? "border-primary bg-primary-muted/35 shadow-md"
                  : "border-border bg-surface"
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-lg font-semibold text-foreground">
                  {tier.name}
                </h3>
                {tier.badge && <Badge variant="primary">{tier.badge}</Badge>}
              </div>
              <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                {tier.description}
              </p>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-semibold tracking-tight text-foreground tabular-nums">
                  {billing === "monthly" ? tier.monthlyPrice : tier.yearlyPrice}
                </span>
                <span className="text-sm text-muted-foreground">
                  /{billing === "monthly" ? "mo" : "yr"}
                </span>
              </div>

              <ul className="mt-6 flex-1 space-y-2.5 text-sm text-foreground">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-success"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={tier.ctaHref}
                className={cn(
                  "mt-8 inline-flex h-10 w-full items-center justify-center rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  tier.highlighted
                    ? "bg-primary text-primary-foreground hover:bg-primary-hover"
                    : "border border-border bg-surface-elevated text-foreground hover:bg-muted"
                )}
              >
                {tier.ctaLabel}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
