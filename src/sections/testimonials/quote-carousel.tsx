"use client";
import { useState } from "react";
export function QuoteCarousel({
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
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      <figure className="my-6 font-serif">
        <blockquote className="text-3xl">
          “
          {
            [
              "Our customers finally understand our story.",
              "We launched two weeks ahead of schedule.",
              "The new system lets our team ship independently.",
            ][index]
          }
          ”
        </blockquote>
        <figcaption className="mt-5">
          {["Maya / Field", "Leo / Loop", "Ana / Mesa"][index]}
        </figcaption>
      </figure>
      <button className="underline" onClick={() => setIndex((index + 1) % 3)}>
        Next quote →
      </button>
    </section>
  );
}
