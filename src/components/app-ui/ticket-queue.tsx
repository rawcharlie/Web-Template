"use client";
import { useState } from "react";
export function TicketQueue({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [statuses, change] = useState(["Open", "In progress", "Resolved"]);
  return (
    <section className="mx-auto w-full max-w-2xl rounded-2xl border p-5 shadow-sm sm:p-7">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      {["Cannot open invoice", "Change plan", "Export question"].map((t, i) => (
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-t py-3"
          key={t}
        >
          {t}
          <select
            aria-label={t}
            className="rounded-lg border p-2"
            value={statuses[i]}
            onChange={(e) =>
              change(statuses.map((v, j) => (i === j ? e.target.value : v)))
            }
          >
            <option>Open</option>
            <option>In progress</option>
            <option>Resolved</option>
          </select>
        </div>
      ))}
    </section>
  );
}
