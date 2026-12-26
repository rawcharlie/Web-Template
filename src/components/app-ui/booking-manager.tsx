"use client";
import { useState } from "react";
export function BookingManager({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [cancelled, change] = useState([false, false, false]);
  return (
    <section className="mx-auto w-full max-w-2xl rounded-2xl border p-5 shadow-sm sm:p-7">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      {["Studio A · 10:00", "Room B · 13:00", "Studio A · 15:00"].map(
        (t, i) => (
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-t py-3"
            key={t}
          >
            <span className={cancelled[i] ? "line-through" : ""}>{t}</span>
            <button
              className="rounded-lg border px-3 py-2 text-sm transition-colors hover:bg-indigo-500/15 disabled:opacity-40"
              onClick={() =>
                change(cancelled.map((n, j) => (i === j ? !n : n)))
              }
            >
              {cancelled[i] ? "Restore" : "Cancel"}
            </button>
          </div>
        ),
      )}
    </section>
  );
}
