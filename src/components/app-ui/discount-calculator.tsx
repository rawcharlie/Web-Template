"use client";
import { useState } from "react";
export function DiscountCalculator({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [index, setIndex] = useState(0);
  const [code, change] = useState("");
  return (
    <section className="mx-auto w-full max-w-2xl rounded-2xl border p-5 shadow-sm sm:p-7">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      <form
        className="flex gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          setIndex(code.trim().toUpperCase() === "SAVE20" ? 1 : 2);
        }}
      >
        <input
          aria-label="Discount code"
          className="w-full rounded-lg border bg-transparent p-3"
          value={code}
          onChange={(e) => {
            change(e.target.value);
            setIndex(0);
          }}
        />
        <button className="rounded-lg border px-3 py-2 text-sm transition-colors hover:bg-indigo-500/15 disabled:opacity-40">
          Apply
        </button>
      </form>
      <output>
        {
          ["Total $100", "20% off · Total $80", "Invalid code · Total $100"][
            index
          ]
        }
      </output>
    </section>
  );
}
