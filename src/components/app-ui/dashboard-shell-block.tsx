"use client";

import { useState } from "react";
import { BarChart3, FolderKanban, Search, Settings, Users } from "lucide-react";

export interface DashboardShellBlockProps {
  workspaceName?: string;
  className?: string;
}

const VIEWS = [
  { id: "overview", label: "Overview", Icon: BarChart3, summary: "99.98% uptime · 42 active deploys this week." },
  { id: "projects", label: "Projects", Icon: FolderKanban, summary: "12 client workspaces synced with design tokens." },
  { id: "team", label: "Team", Icon: Users, summary: "6 active collaborators with Studio permissions." },
  { id: "settings", label: "Settings", Icon: Settings, summary: "Global theme tokens and webhook endpoints configured." },
];

export function DashboardShellBlock({
  workspaceName = "Acme Cloud",
  className = "",
}: DashboardShellBlockProps) {
  const [active, setActive] = useState("overview");
  const [query, setQuery] = useState("");
  const current = VIEWS.find((v) => v.id === active) ?? VIEWS[0];

  return (
    <div
      className={`grid w-full overflow-hidden rounded-2xl border border-border bg-surface-elevated shadow-sm md:grid-cols-[13rem_1fr] ${className}`}
    >
      <aside className="border-b border-border bg-surface p-3 md:border-b-0 md:border-r">
        <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {workspaceName}
        </p>
        <nav aria-label="App navigation" className="flex gap-1 overflow-x-auto md:flex-col">
          {VIEWS.map((view) => {
            const Icon = view.Icon;
            const selected = view.id === active;
            return (
              <button
                key={view.id}
                type="button"
                onClick={() => setActive(view.id)}
                className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                  selected
                    ? "bg-primary-muted text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Icon className="size-3.5 shrink-0" aria-hidden="true" />
                {view.label}
              </button>
            );
          })}
        </nav>
      </aside>

      <div className="flex flex-col">
        <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
          <div className="relative flex-1 max-w-xs">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter records..."
              aria-label="Filter dashboard records"
              className="w-full rounded-lg border border-border bg-surface py-1.5 pl-8 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <span className="rounded-full bg-primary-muted px-2.5 py-0.5 text-[11px] font-medium text-primary">
            Live
          </span>
        </div>

        <div className="space-y-3 p-5">
          <h4 className="text-base font-semibold text-foreground">
            {current.label}
          </h4>
          <p className="text-sm text-muted-foreground">{current.summary}</p>
          {query.trim() && (
            <p className="rounded-lg border border-border bg-surface px-3 py-2 font-mono text-xs text-muted-foreground">
              Filtering {current.label.toLowerCase()} for &ldquo;{query.trim()}&rdquo;
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
