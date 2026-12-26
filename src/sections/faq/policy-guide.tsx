"use client";
import { useState } from "react";
const options = ["Timing", "Payment", "Revisions"];
export function PolicyGuide({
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
      <details className="mt-5 border-t py-4" key={index} open>
        <summary className="cursor-pointer font-bold">
          {
            [
              "How long does it take?",
              "How do we pay?",
              "Can we make changes?",
            ][index]
          }
        </summary>
        {
          [
            "Most projects take four weeks.",
            "We split invoices across two milestones.",
            "Two rounds of edits are included.",
          ][index]
        }
      </details>
    </section>
  );
}
