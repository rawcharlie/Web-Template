"use client";
import { useState } from "react";
export function HelpSearch({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [query, setQuery] = useState("");
  const results = [
    ["When do we start?", "After the kickoff call."],
    ["Who owns the files?", "You receive all source files."],
    ["Do you offer support?", "We include a month of support."],
  ].filter((row) => row.join(" ").toLowerCase().includes(query.toLowerCase()));
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-10 sm:py-16">
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
        {title}
      </h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      <input
        className="mb-4 w-full rounded-xl border bg-transparent p-3"
        aria-label="Search help"
        placeholder="Search help"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {results.length ? (
        results.map(([q, a]) => (
          <details className="border-t py-4" key={q}>
            <summary className="cursor-pointer">{q}</summary>
            {a}
          </details>
        ))
      ) : (
        <p>No matching questions</p>
      )}
    </section>
  );
}
