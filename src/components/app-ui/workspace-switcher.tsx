"use client";
import { useState } from "react";
export function WorkspaceSwitcher({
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
      <select
        className="w-full rounded-lg border bg-transparent p-3"
        aria-label="Workspace"
        value={index}
        onChange={(e) => setIndex(+e.target.value)}
      >
        {["Personal", "Studio", "Agency"].map((v, i) => (
          <option key={v} value={i}>
            {v}
          </option>
        ))}
      </select>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t py-3">
        {[1, 6, 24][index]} members
        <strong>{[3, 12, 41][index]} projects</strong>
      </div>
    </section>
  );
}
