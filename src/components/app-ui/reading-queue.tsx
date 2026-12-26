"use client";
import { useState } from "react";
export function ReadingQueue({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [saved, save] = useState([true, false, false]);
  return (
    <section className="mx-auto w-full max-w-2xl rounded-2xl border p-5 shadow-sm sm:p-7">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      {[
        "The craft of typography",
        "Responsive grids",
        "Working with motion",
      ].map((v, i) => (
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-t py-3"
          key={v}
        >
          {v}
          <button
            aria-pressed={saved[i]}
            className="rounded-lg border px-3 py-2 text-sm transition-colors hover:bg-indigo-500/15 disabled:opacity-40"
            onClick={() => save(saved.map((x, j) => (i === j ? !x : x)))}
          >
            {saved[i] ? "★ Saved" : "☆ Save"}
          </button>
        </div>
      ))}
    </section>
  );
}
