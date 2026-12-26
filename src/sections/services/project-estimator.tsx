"use client";
import { useState } from "react";
export function ProjectEstimator({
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
  const [index, setIndex] = useState(4);
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-10 sm:py-16">
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
        {title}
      </h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      <label>
        Pages · {index}
        <input
          className="my-6 block w-full"
          type="range"
          min={1}
          max={20}
          value={index}
          onChange={(e) => setIndex(+e.target.value)}
        />
      </label>
      <output className="mb-5 block text-4xl font-bold tabular-nums">
        ${800 + index * 250}
      </output>
      <a
        className="inline-flex rounded-full bg-zinc-100 px-5 py-3 font-medium text-zinc-950 shadow transition-transform hover:-translate-y-1"
        href={href}
      >
        {ctaLabel} →
      </a>
    </section>
  );
}
