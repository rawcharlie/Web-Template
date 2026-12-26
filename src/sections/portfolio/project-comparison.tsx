"use client";
import { useState } from "react";
import { Poster } from "@/sections/portfolio/work-showcase";
export function ProjectComparison({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [index, setIndex] = useState(50);
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-10 sm:py-16">
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
        {title}
      </h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      <div className="relative overflow-hidden rounded-xl">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
          <Poster index={0} />
        </div>
        <div
          className="absolute inset-0 grayscale"
          style={{ clipPath: "inset(0 " + (100 - index) + "% 0 0)" }}
        >
          <Poster index={1} />
        </div>
        <div
          className="absolute inset-y-0 border-l-2 border-white"
          style={{ left: index + "%" }}
        />
      </div>
      <input
        aria-label="Before percentage"
        className="w-full"
        type="range"
        value={index}
        onChange={(e) => setIndex(+e.target.value)}
      />
    </section>
  );
}
