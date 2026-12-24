"use client";

import { useState } from "react";
import { CheckCircle2, Clock, GitCommitHorizontal } from "lucide-react";

export interface ActivityFeedProps {
  className?: string;
}

const EVENTS = [
  { id: "1", actor: "Maya Lin", action: "Published v2.4 design tokens", kind: "release", time: "4m ago", ok: true },
  { id: "2", actor: "Alex Rivera", action: "Synced 6 components to client repo", kind: "sync", time: "19m ago", ok: true },
  { id: "3", actor: "CI Runner", action: "Production Next.js build queued", kind: "build", time: "42m ago", ok: false },
  { id: "4", actor: "Samira Rao", action: "Approved pricing section snapshot", kind: "release", time: "2h ago", ok: true },
];

export function ActivityFeed({ className = "" }: ActivityFeedProps) {
  const [filter, setFilter] = useState("all");
  const visible =
    filter === "all" ? EVENTS : EVENTS.filter((item) => item.kind === filter);

  return (
    <div
      className={`w-full rounded-2xl border border-border bg-surface-elevated p-5 ${className}`}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-foreground">
          Activity Stream
        </h3>
        <div className="flex gap-1">
          {["all", "release", "sync", "build"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium capitalize ${
                filter === tab
                  ? "bg-primary-muted text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <ul className="divide-y divide-border">
        {visible.map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between gap-3 py-3 text-sm"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-surface text-primary">
                <GitCommitHorizontal className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate font-medium text-foreground">
                  {item.action}
                </p>
                <p className="text-xs text-muted-foreground">{item.actor}</p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
              {item.ok ? (
                <CheckCircle2
                  className="size-3.5 text-success"
                  aria-hidden="true"
                />
              ) : (
                <Clock className="size-3.5 text-warning" aria-hidden="true" />
              )}
              <span className="font-mono">{item.time}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
