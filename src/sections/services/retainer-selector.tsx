"use client";
import { useState } from "react";
const options = ["10 hours", "20 hours", "40 hours"];
export function RetainerSelector({
  title,
  description,
  ctaLabel,
  href,
}: {
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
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
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border p-5">
        <strong className="text-3xl">${[900, 1700, 3200][index]} / mo</strong>
        <a
          className="inline-flex rounded-full bg-zinc-100 px-5 py-3 font-medium text-zinc-950 shadow transition-transform hover:-translate-y-1"
          href={href}
        >
          {ctaLabel} →
        </a>
      </div>
    </section>
  );
}
