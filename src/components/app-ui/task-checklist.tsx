"use client";
import { useState } from "react";
export function TaskChecklist({
  title,
  description,
  tasks = ["Check accessibility", "Review copy", "Test on mobile"],
  onChange,
}: {
  title: string;
  description: string;
  tasks?: string[];
  onChange?: (completed: string[]) => void;
}) {
  const [done, setDone] = useState<string[]>([]);
  const completed = tasks.filter((t) => done.includes(t));
  return (
    <section className="mx-auto w-full max-w-2xl rounded-2xl border p-5 shadow-sm sm:p-7">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      {tasks.length ? (
        <>
          <output className="text-sm">
            {completed.length} of {tasks.length} complete
          </output>
          <progress
            aria-label="Tasks completed"
            className="mb-4 w-full accent-indigo-600"
            value={completed.length}
            max={tasks.length}
          />
        </>
      ) : (
        <p>No tasks yet.</p>
      )}
      {tasks.map((t) => (
        <label
          className="flex flex-wrap items-center justify-between gap-3 border-t py-3"
          key={t}
        >
          <span className={done.includes(t) ? "line-through" : ""}>{t}</span>
          <input
            type="checkbox"
            checked={done.includes(t)}
            onChange={(e) => {
              const next = e.target.checked
                ? [...completed, t]
                : completed.filter((x) => x !== t);
              setDone(next);
              onChange?.(next);
            }}
          />
        </label>
      ))}
    </section>
  );
}
