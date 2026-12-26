"use client";
import { useState, useEffect } from "react";
export function WorkTimer({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [seconds, tick] = useState(0),
    [running, toggle] = useState(false);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => tick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, [running]);
  return (
    <section className="mx-auto w-full max-w-2xl rounded-2xl border p-5 shadow-sm sm:p-7">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      <output className="text-5xl tabular-nums">
        {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
      </output>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t py-3">
        <button
          className="rounded-lg border px-3 py-2 text-sm transition-colors hover:bg-indigo-500/15 disabled:opacity-40"
          onClick={() => toggle(!running)}
        >
          {running ? "Pause" : "Start"}
        </button>
        <button
          className="rounded-lg border px-3 py-2 text-sm transition-colors hover:bg-indigo-500/15 disabled:opacity-40"
          onClick={() => {
            toggle(false);
            tick(0);
          }}
        >
          Reset
        </button>
      </div>
    </section>
  );
}
