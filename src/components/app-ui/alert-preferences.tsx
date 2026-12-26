"use client";
import { useState } from "react";
export function AlertPreferences({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [enabled, setEnabled] = useState([true, true, false]);
  return (
    <section className="mx-auto w-full max-w-2xl rounded-2xl border p-5 shadow-sm sm:p-7">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      {["Messages", "Mentions", "Weekly digest"].map((x, i) => (
        <label
          className="flex flex-wrap items-center justify-between gap-3 border-t py-3"
          key={x}
        >
          {x}
          <input
            className="size-5 accent-indigo-600"
            type="checkbox"
            role="switch"
            checked={enabled[i]}
            onChange={() =>
              setEnabled(enabled.map((v, j) => (i === j ? !v : v)))
            }
          />
        </label>
      ))}
    </section>
  );
}
