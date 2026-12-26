"use client";
import { useState } from "react";
export function MessageInbox({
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
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          {["Design review", "Invoice update", "Launch plan"].map((x, i) => (
            <button
              key={x}
              className="block w-full rounded-lg p-3 text-left aria-pressed:bg-indigo-500/20"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              {x}
            </button>
          ))}
        </div>
        <article className="rounded-lg border p-4">
          {
            [
              "The new cover is ready to review.",
              "We received your payment.",
              "Can we move launch to Tuesday?",
            ][index]
          }
        </article>
      </div>
    </section>
  );
}
