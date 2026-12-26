"use client";
import { useState } from "react";
export function BasketSummary({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const prices = [18, 6];
  const [qty, update] = useState([1, 2]);
  return (
    <section className="mx-auto w-full max-w-2xl rounded-2xl border p-5 shadow-sm sm:p-7">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      {["Notebook", "Pen"].map((v, i) => (
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-t py-3"
          key={v}
        >
          {v} · ${prices[i]}
          <input
            aria-label={v + " quantity"}
            className="w-20 rounded border p-2"
            type="number"
            min={0}
            max={99}
            value={qty[i]}
            onChange={(e) =>
              update(
                qty.map((n, j) =>
                  i === j
                    ? Math.max(0, Math.min(99, Math.floor(+e.target.value)))
                    : n,
                ),
              )
            }
          />
        </div>
      ))}
      <strong>
        Total ${qty.reduce((sum, n, i) => sum + n * prices[i], 0)}
      </strong>
    </section>
  );
}
