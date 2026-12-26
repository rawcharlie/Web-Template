"use client";
import { useState } from "react";
const options = ["2018", "2021", "2025"];
export function CompanyMilestones({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [index, setIndex] = useState(0);
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-10 sm:py-16">
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
        {title}
      </h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>{" "}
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
      </div>{" "}
      <div className="mt-4 rounded-xl bg-indigo-500/10 p-8 text-2xl">
        {
          [
            "Opened our first workshop",
            "Shipped our 100th project",
            "Opened a second studio in Berlin",
          ][index]
        }
      </div>
    </section>
  );
}
