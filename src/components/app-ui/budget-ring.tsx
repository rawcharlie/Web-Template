"use client";
import { useState } from "react";
export function BudgetRing({
  title,
  description,
  budgets = { Design: 68, Ads: 34, Tools: 83 },
}: {
  title: string;
  description: string;
  budgets?: Record<string, number>;
}) {
  const [selected, setIndex] = useState(0);
  const options = Object.keys(budgets);
  const index = options[selected] === undefined ? 0 : selected;
  if (!options.length)
    return (
      <section className="p-5">
        <h2>{title}</h2>
        <p>No data available.</p>
      </section>
    );
  return (
    <section className="mx-auto w-full max-w-2xl rounded-2xl border p-5 shadow-sm sm:p-7">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      <div className="flex flex-wrap items-center gap-6">
        <div
          className="grid size-36 place-items-center rounded-full"
          style={{
            background:
              "conic-gradient(#6366f1 " +
              Math.min(100, Math.max(0, budgets[options[index]])) +
              "%,#8882 0)",
          }}
        >
          <strong
            aria-live="polite"
            className="grid size-28 place-items-center rounded-full bg-zinc-950 text-2xl text-white"
          >
            {Math.min(100, Math.max(0, budgets[options[index]]))}%
          </strong>
        </div>
        <div className="flex flex-wrap gap-2">
          {options.map((item, i) => (
            <button
              type="button"
              key={item}
              aria-pressed={index === i}
              className="rounded-full border px-4 py-2 text-sm transition-colors aria-pressed:bg-indigo-600 aria-pressed:text-white"
              onClick={() => setIndex(i)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
