"use client";
import { useState } from "react";
export function RolePermissions({
  title,
  description,
  roles = {
    Viewer: ["View content"],
    Editor: ["View content", "Edit projects"],
    Owner: ["View content", "Edit projects", "Manage billing"],
  },
}: {
  title: string;
  description: string;
  roles?: Record<string, string[]>;
}) {
  const [selected, setIndex] = useState(0);
  const options = Object.keys(roles);
  const permissions = [...new Set(Object.values(roles).flat())];
  const index = options[selected] === undefined ? 0 : selected;
  if (!options.length)
    return (
      <section className="p-5">
        <h2>{title}</h2>
        <p>No data available.</p>
      </section>
    );
  return (
    <section className="mx-auto w-full max-w-2xl rounded-2xl border p-5 shadow-sm sm:p-7">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((item, i) => (
          <button
            type="button"
            key={item}
            aria-pressed={index === i}
            className="rounded-full border px-4 py-2 text-sm transition-colors aria-pressed:bg-indigo-600 aria-pressed:text-white"
            onClick={() => setIndex(i)}
          >
            {item}
          </button>
        ))}
      </div>
      {permissions.map((v) => (
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-t py-3"
          key={v}
        >
          {v}
          <strong>
            {roles[options[index]].includes(v) ? "Allowed" : "Restricted"}
          </strong>
        </div>
      ))}
    </section>
  );
}
