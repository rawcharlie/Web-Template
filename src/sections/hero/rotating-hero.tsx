"use client";
import { useState } from "react";
export function RotatingHero({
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
      <div className="text-center">
        <h2 className="text-5xl font-bold tracking-tight">
          {title}{" "}
          <button
            className="block w-full text-indigo-400 underline decoration-dotted"
            onClick={() => setIndex((index + 1) % 3)}
          >
            {["founders", "artists", "makers"][index]} ↻
          </button>
        </h2>
        <p className="my-5">{description}</p>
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
