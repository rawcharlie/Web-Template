"use client";
import { useState } from "react";
export function ExpenseReview({
  title,
  description,
  amount = "$124.00",
  category = "Rail / Return",
  onDecision,
}: {
  title: string;
  description: string;
  amount?: string;
  category?: string;
  onDecision?: (decision: "approved" | "declined" | "pending") => void;
}) {
  const [index, setIndex] = useState(0);
  function decide(value: number) {
    setIndex(value);
    onDecision?.(
      value === 1 ? "approved" : value === 2 ? "declined" : "pending",
    );
  }
  return (
    <section className="mx-auto w-full max-w-2xl rounded-2xl border p-5 shadow-sm sm:p-7">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      <div className="mb-4 rounded-xl bg-indigo-500/10 p-5">
        <small>{category}</small>
        <p className="text-3xl">{amount}</p>
      </div>
      {index ? (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t py-3">
          <output
            className={index === 1 ? "text-emerald-600" : "text-rose-500"}
          >
            {index === 1 ? "Approved" : "Declined"}
          </output>
          <button
            className="rounded-lg border px-3 py-2 text-sm transition-colors hover:bg-indigo-500/15 disabled:opacity-40"
            type="button"
            onClick={() => decide(0)}
          >
            Undo
          </button>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t py-3">
          <button
            className="rounded-lg border px-3 py-2 text-sm transition-colors hover:bg-indigo-500/15 disabled:opacity-40"
            type="button"
            onClick={() => decide(2)}
          >
            Decline
          </button>
          <button
            className="rounded-lg border px-3 py-2 text-sm transition-colors hover:bg-indigo-500/15 disabled:opacity-40"
            type="button"
            onClick={() => decide(1)}
          >
            Approve
          </button>
        </div>
      )}
    </section>
  );
}
