"use client";

import { useState } from "react";
import { Check } from "lucide-react";

export interface ComparisonPricingProps {
  title?: string;
}

const PLANS = [
  {
    name: "Starter",
    monthly: 0,
    annual: 0,
    description: "Everything required for personal sites and prototypes.",
    features: ["Full component registry", "Playground live codegen", "ZIP starter exports"],
    highlight: false,
  },
  {
    name: "Studio",
    monthly: 29,
    annual: 24,
    description: "Built for freelance designers & agile product teams.",
    features: ["Unlimited client projects", "Local folder sync", "Brand design token kits"],
    highlight: true,
  },
  {
    name: "Agency",
    monthly: 79,
    annual: 64,
    description: "Multi-brand delivery with hosted client review links.",
    features: ["Everything in Studio", "Hosted snapshot reviews", "Custom MCP & AI agent kit"],
    highlight: false,
  },
];

export function ComparisonPricing({
  title = "Transparent plans for every stage",
}: ComparisonPricingProps) {
  const [annual, setAnnual] = useState(true);

  return (
    <section className="@container w-full bg-background px-4 py-12 text-foreground sm:px-6">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="flex flex-col items-start justify-between gap-4 @xl:flex-row @xl:items-end">
          <div className="space-y-1.5">
            <h2 className="text-2xl font-semibold tracking-tight @xl:text-3xl">
              {title}
            </h2>
            <p className="text-sm text-muted-foreground">
              Switch billing cadence to compare annual savings.
            </p>
          </div>
          <div
            role="group"
            aria-label="Billing interval"
            className="inline-flex items-center rounded-xl border border-border bg-surface p-1"
          >
            <button
              type="button"
              aria-pressed={!annual}
              onClick={() => setAnnual(false)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                !annual
                  ? "bg-surface-elevated text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              aria-pressed={annual}
              onClick={() => setAnnual(true)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                annual
                  ? "bg-surface-elevated text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Annual (-20%)
            </button>
          </div>
        </div>

        <div className="grid gap-4 @xl:grid-cols-3">
          {PLANS.map((plan) => {
            const price = annual ? plan.annual : plan.monthly;
            return (
              <div
                key={plan.name}
                className={`flex flex-col justify-between rounded-2xl border p-6 ${
                  plan.highlight
                    ? "border-primary bg-surface-elevated shadow-md"
                    : "border-border bg-surface-elevated"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold">{plan.name}</h3>
                    {plan.highlight && (
                      <span className="rounded-full bg-primary-muted px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {plan.description}
                  </p>
                  <p className="text-3xl font-semibold tracking-tight">
                    ${price}
                    <span className="text-sm font-normal text-muted-foreground">
                      /mo
                    </span>
                  </p>
                  <ul className="space-y-2 border-t border-border pt-4 text-xs">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <Check
                          className="size-3.5 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#contact"
                  className={`mt-6 inline-flex w-full items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    plan.highlight
                      ? "bg-primary text-primary-foreground hover:bg-primary-hover"
                      : "border border-border bg-surface text-foreground hover:bg-muted"
                  }`}
                >
                  Choose {plan.name}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
