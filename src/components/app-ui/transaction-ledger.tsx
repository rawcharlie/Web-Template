"use client";
import { useState } from "react";
const options = ["All", "Income", "Expenses"];
export function TransactionLedger({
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
      {[
        ["Payout", 2400],
        ["Hosting", -35],
        ["Tools", -64],
        ["Deposit", 600],
      ].map(
        ([k, v]) =>
          (!index || (index === 1 ? +v > 0 : +v < 0)) && (
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-t py-3"
              key={k}
            >
              {k}
              <b className={+v > 0 ? "text-emerald-500" : ""}>{v} USD</b>
            </div>
          ),
      )}
    </section>
  );
}
