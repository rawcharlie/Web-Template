"use client";
import { useState } from "react";
const options = ["09:00", "13:30", "16:00"];
export function MeetingPlanner({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [index, setIndex] = useState(0);
  const [day, choose] = useState("");
  return (
    <section className="mx-auto w-full max-w-2xl rounded-2xl border p-5 shadow-sm sm:p-7">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      <input
        aria-label="Meeting date"
        className="w-full rounded-lg border bg-transparent p-3"
        type="date"
        value={day}
        onChange={(e) => choose(e.target.value)}
      />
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
      <output>{day ? day + " · " + options[index] : "Select a date"}</output>
    </section>
  );
}
