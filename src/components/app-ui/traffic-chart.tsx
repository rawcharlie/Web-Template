"use client";
import { useState } from "react";
const options = ["This week", "Last week"];
export function TrafficChart({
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
      <div className="mt-5 flex h-48 items-end gap-2">
        {[
          [46, 65, 36, 72, 90, 58, 23],
          [25, 36, 74, 63, 56, 48, 20],
        ][index].map((v, i) => (
          <div
            className="flex-1 rounded-t-md bg-indigo-600 text-center text-xs text-white transition-all motion-reduce:transition-none"
            style={{ height: v + "%" }}
            key={i}
          >
            {v}
            <br />
            {"MTWTFSS"[i]}
          </div>
        ))}
      </div>
    </section>
  );
}
