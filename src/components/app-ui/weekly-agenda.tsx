"use client";
import { useState } from "react";
const options = ["Mon", "Tue", "Wed"];
export function WeeklyAgenda({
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
        ["09:00 Standup", "14:00 Sprint planning"],
        ["11:00 Research", "15:00 Prototype"],
        ["10:00 Client call", "16:00 Handoff"],
      ][index].map((t) => (
        <p
          key={t}
          className="mt-3 rounded-lg border-l-4 border-indigo-500 bg-indigo-500/10 p-4"
        >
          {t}
        </p>
      ))}
    </section>
  );
}
