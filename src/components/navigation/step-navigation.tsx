"use client";

import { useState } from "react";
import { Check } from "lucide-react";

export interface StepNavigationProps {
  steps: { label: string; href: string }[];
  currentHref?: string;
  label?: string;
}

export function StepNavigation({
  steps,
  currentHref,
  label = "Steps",
}: StepNavigationProps) {
  const [selected, select] = useState(steps[0]?.href);
  const current = Math.max(
    0,
    steps.findIndex((step) => step.href === (currentHref ?? selected)),
  );
  return (
    <nav aria-label={label} className="@container mx-auto w-full max-w-4xl">
      <ol className="flex flex-col @lg:flex-row">
        {steps.map(({ label, href }, i) => (
          <li key={href} className="relative min-w-0 flex-1">
            {i < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute left-5 top-5 h-full w-0.5 bg-border @lg:left-1/2 @lg:h-0.5 @lg:w-full"
              >
                <span
                  className={
                    "block size-full origin-top bg-primary motion-safe:transition-transform motion-safe:duration-500 @lg:origin-left " +
                    (i < current
                      ? "scale-100"
                      : "scale-y-0 @lg:scale-x-0 @lg:scale-y-100")
                  }
                />
              </span>
            )}
            <a
              href={href}
              onClick={() => select(href)}
              aria-current={i === current ? "step" : undefined}
              className="group relative flex items-center gap-3 rounded-lg pb-4 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring @lg:flex-col @lg:px-2 @lg:pb-0 @lg:text-center"
            >
              <span
                className={
                  "grid size-10 shrink-0 place-items-center rounded-full border tabular-nums group-hover:border-primary motion-safe:transition-colors " +
                  (i <= current
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-surface-elevated text-muted-foreground") +
                  (i === current ? " ring-4 ring-primary/15" : "")
                }
              >
                {i < current ? (
                  <Check aria-label="Completed" size={18} />
                ) : (
                  i + 1
                )}
              </span>
              <span
                className={
                  "min-w-0 max-w-full break-words " +
                  (i === current ? "text-primary" : "text-foreground")
                }
              >
                {label}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
