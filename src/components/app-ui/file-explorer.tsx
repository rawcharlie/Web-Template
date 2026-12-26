"use client";
import { useState } from "react";
export function FileExplorer({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [q, search] = useState("");
  const files = [
    ["Brief.pdf", "3 MB"],
    ["Mark.svg", "14 KB"],
    ["Banner.jpg", "1 MB"],
  ].filter(([f]) => f.toLowerCase().includes(q.toLowerCase()));
  return (
    <section className="mx-auto w-full max-w-2xl rounded-2xl border p-5 shadow-sm sm:p-7">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      <input
        aria-label="Find files"
        className="w-full rounded-lg border bg-transparent p-3"
        placeholder="Search files"
        value={q}
        onChange={(e) => search(e.target.value)}
      />
      {files.length ? (
        files.map(([file, size]) => (
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-t py-3"
            key={file}
          >
            <strong>{file}</strong>
            <small>{size}</small>
          </div>
        ))
      ) : (
        <p>No files found</p>
      )}
    </section>
  );
}
