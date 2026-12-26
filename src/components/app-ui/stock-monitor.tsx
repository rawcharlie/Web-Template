"use client";
import { useState } from "react";
export function StockMonitor({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [index, setIndex] = useState(0);
  return (
    <section className="mx-auto w-full max-w-2xl rounded-2xl border p-5 shadow-sm sm:p-7">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      <label>
        <input
          type="checkbox"
          checked={!!index}
          onChange={(e) => setIndex(+e.target.checked)}
        />{" "}
        Low stock only
      </label>
      {["Canvas", "Ink", "Paper"].map((name, i) => {
        const n = [4, 8, 2][i];
        return (
          (!index || n < 5) && (
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-t py-3"
              key={name}
            >
              {name}
              <meter min={0} max={10} low={5} high={8} optimum={10} value={n} />
              {n} left
            </div>
          )
        );
      })}
    </section>
  );
}
