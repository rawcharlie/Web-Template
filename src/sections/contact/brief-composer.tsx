"use client";
import { useState } from "react";
export function BriefComposer({
  title,
  description,
  email,
}: {
  title: string;
  description: string;
  email: string;
}) {
  const [query, setQuery] = useState("");
  const descriptionEmail = email;
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-10 sm:py-16">
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
        {title}
      </h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      <textarea
        aria-label="Project brief"
        className="mb-3 w-full rounded-xl border bg-transparent p-4"
        placeholder="Tell us about your project"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <a
        className="underline"
        href={
          "mailto:" + descriptionEmail + "?body=" + encodeURIComponent(query)
        }
      >
        Open email →
      </a>
    </section>
  );
}
