"use client";

import { useState } from "react";

export interface SpotlightTabsProps {
  tabs?: string[];
  color?: string;
  className?: string;
}

const DEFAULT_TABS = ["Design", "Motion", "Tokens", "Export"];

export function SpotlightTabs({
  tabs = DEFAULT_TABS,
  color = "#3b82f6",
  className = "",
}: SpotlightTabsProps) {
  const [active, setActive] = useState(0);
  const [spotX, setSpotX] = useState<number | null>(null);

  return (
    <div
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setSpotX(e.clientX - rect.left);
      }}
      onPointerLeave={() => setSpotX(null)}
      role="tablist"
      aria-label="Spotlight navigation tabs"
      className={`relative inline-flex flex-wrap items-center gap-1 overflow-hidden rounded-xl border border-border bg-surface-elevated p-1.5 ${className}`}
    >
      {spotX !== null && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-28 -translate-x-1/2 opacity-30 blur-md"
          style={{
            left: spotX,
            background: `radial-gradient(circle, ${color}, transparent 70%)`,
          }}
        />
      )}
      {tabs.map((tab, idx) => {
        const selected = idx === active;
        return (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => setActive(idx)}
            className={`relative z-10 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              selected
                ? "bg-surface text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab}
            {selected && (
              <span
                aria-hidden="true"
                className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full"
                style={{ backgroundColor: color }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
