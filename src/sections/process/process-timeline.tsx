"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";

export interface ProcessTimelineProps {
  title: string;
  description: string;
  steps: { title: string; duration: string; description: string }[];
}

export function ProcessTimeline({
  title,
  description,
  steps,
}: ProcessTimelineProps) {
  const [active, setActive] = useState<number | null>(0);
  const id = useId();
  return (
    <section className="@container w-full bg-surface text-foreground">
      <div className="mx-auto grid max-w-6xl items-start gap-8 px-5 py-10 @2xl:grid-cols-[2fr_3fr] @2xl:gap-14 @2xl:p-12">
        <div className="min-w-0 break-words">
          <h2 className="text-3xl font-semibold tracking-tight @lg:text-4xl">
            {title}
          </h2>
          <p className="mt-4 max-w-prose text-sm leading-6 text-muted-foreground">
            {description}
          </p>
        </div>
        <ol className="min-w-0">
          {steps.map((step, i) => {
            const expanded = active === i;
            const panel = id + "-" + i;
            return (
              <li key={i} className="relative pb-6 last:pb-0">
                {i < steps.length - 1 && (
                  <span
                    className="absolute bottom-0 left-5 top-10 w-px bg-border-strong"
                    aria-hidden="true"
                  />
                )}
                <h3>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panel}
                    onClick={() => setActive(expanded ? null : i)}
                    className="group flex w-full items-start gap-4 rounded-xl text-left focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-border-strong bg-surface-elevated text-sm font-semibold group-aria-expanded:border-primary group-aria-expanded:bg-primary group-aria-expanded:text-primary-foreground motion-safe:transition-colors">
                      {i + 1}
                    </span>
                    <span className="min-w-0 flex-1 break-words">
                      <span className="block font-semibold">{step.title}</span>
                      <span className="block text-xs text-muted-foreground">
                        {step.duration}
                      </span>
                    </span>
                    <Plus
                      className="mt-2 size-5 shrink-0 group-aria-expanded:rotate-45 motion-safe:transition-transform"
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panel}
                  aria-hidden={!expanded}
                  className={
                    "grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-300 " +
                    (expanded
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0")
                  }
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="break-words pl-14 pt-3 text-sm leading-6 text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
