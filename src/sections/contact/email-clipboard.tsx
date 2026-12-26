"use client";
import { useState } from "react";
export function EmailClipboard({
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
      <button
        className="rounded-full border px-5 py-3"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(description);
            setIndex(1);
          } catch {
            setIndex(2);
          }
        }}
      >
        {["Copy email", "Copied", "Select the address above to copy"][index]}
      </button>
    </section>
  );
}
