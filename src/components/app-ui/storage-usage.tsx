"use client";
import { useState } from "react";
export function StorageUsage({
  title,
  description,
  usage = { Video: 42, Images: 21, Other: 12 },
  capacity = 100,
}: {
  title: string;
  description: string;
  usage?: Record<string, number>;
  capacity?: number;
}) {
  const [selected, setIndex] = useState(0);
  const options = Object.keys(usage);
  const sizes = Object.values(usage).map((v) => Math.max(0, v));
  const used = sizes.reduce((a, b) => a + b, 0);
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
      <div className="mb-4 flex h-4 overflow-hidden rounded-full bg-zinc-500/15">
        {sizes.map((v, i) => (
          <div
            key={options[i]}
            style={{
              width: (100 * v) / Math.max(1, capacity, used) + "%",
              background: ["#6366f1", "#2dd4bf", "#fbbf24"][i % 3],
            }}
          />
        ))}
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
      <output className="mt-4 block">
        {options[index]} · {sizes[index]} GB · {used} of {capacity} GB used
      </output>
    </section>
  );
}
