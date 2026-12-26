"use client";
import { useState } from "react";
export function InvoiceBuilder({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [hours, setHours] = useState(8),
    [rate, setRate] = useState(90);
  return (
    <section className="mx-auto w-full max-w-2xl rounded-2xl border p-5 shadow-sm sm:p-7">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      <div className="grid grid-cols-2 gap-3">
        <label>
          Hours
          <input
            type="number"
            min={0}
            className="w-full rounded-lg border bg-transparent p-3"
            value={hours}
            onChange={(e) => setHours(Math.max(0, +e.target.value))}
          />
        </label>
        <label>
          Rate (USD)
          <input
            type="number"
            min={0}
            className="w-full rounded-lg border bg-transparent p-3"
            value={rate}
            onChange={(e) => setRate(Math.max(0, +e.target.value))}
          />
        </label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t py-3">
        Total<output className="text-2xl">${(hours * rate).toFixed(2)}</output>
      </div>
    </section>
  );
}
