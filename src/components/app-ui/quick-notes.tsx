"use client";
import { useState } from "react";
export function QuickNotes({
  title,
  description,
  initialNote = "",
  onChange,
}: {
  title: string;
  description: string;
  initialNote?: string;
  onChange?: (value: string) => void;
}) {
  const [note, save] = useState(initialNote);
  function update(value: string) {
    save(value);
    onChange?.(value);
  }
  return (
    <section className="mx-auto w-full max-w-2xl rounded-2xl border p-5 shadow-sm sm:p-7">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      <textarea
        className="w-full rounded-lg border bg-transparent p-3"
        aria-label="Note"
        rows={5}
        value={note}
        onChange={(e) => update(e.target.value)}
      />
      <div className="flex flex-wrap items-center justify-between gap-3 border-t py-3">
        {note.trim() ? note.trim().split(/\s+/).length : 0} words
        <button
          className="rounded-lg border px-3 py-2 text-sm transition-colors hover:bg-indigo-500/15 disabled:opacity-40"
          type="button"
          disabled={!note}
          onClick={() => update("")}
        >
          Clear
        </button>
      </div>
    </section>
  );
}
