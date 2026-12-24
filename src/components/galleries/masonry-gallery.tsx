"use client";

import { useState } from "react";
import { X } from "lucide-react";

export interface MasonryItem {
  id: string;
  title: string;
  category: string;
  aspect?: "tall" | "wide" | "square";
  accent?: string;
}

export interface MasonryGalleryProps {
  title?: string;
  items?: MasonryItem[];
  className?: string;
}

const DEFAULT_ITEMS: MasonryItem[] = [
  { id: "1", title: "Solstice Study", category: "Editorial", aspect: "tall", accent: "#6366f1" },
  { id: "2", title: "Brutalist Concrete", category: "Architecture", aspect: "square", accent: "#0ea5e9" },
  { id: "3", title: "Amber Ridge", category: "Landscape", aspect: "wide", accent: "#f59e0b" },
  { id: "4", title: "Glass Pavilion", category: "Architecture", aspect: "tall", accent: "#10b981" },
  { id: "5", title: "Monochrome Form", category: "Editorial", aspect: "square", accent: "#ec4899" },
  { id: "6", title: "Harbor Mist", category: "Landscape", aspect: "wide", accent: "#8b5cf6" },
];

export function MasonryGallery({
  title = "Visual Archive",
  items = DEFAULT_ITEMS,
  className = "",
}: MasonryGalleryProps) {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<MasonryItem | null>(null);
  const categories = ["All", ...new Set(items.map((item) => item.category))];
  const visible =
    filter === "All" ? items : items.filter((item) => item.category === filter);

  return (
    <section className={`w-full space-y-4 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-semibold tracking-tight text-foreground">
          {title}
        </h3>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter gallery">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={filter === cat}
              onClick={() => setFilter(cat)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                filter === cat
                  ? "border-primary bg-primary-muted text-primary"
                  : "border-border bg-surface text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
        {visible.map((item) => {
          const heightClass =
            item.aspect === "tall"
              ? "h-60"
              : item.aspect === "wide"
                ? "h-36"
                : "h-44";
          const tone = item.accent ?? "#6366f1";
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-xl border border-border bg-surface-elevated text-left transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div
                className={`relative w-full overflow-hidden ${heightClass}`}
                style={{
                  background: `linear-gradient(135deg, ${tone}40, #0f172a)`,
                }}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 opacity-60 transition-transform duration-500 group-hover:scale-105"
                  style={{
                    background: `radial-gradient(circle at 30% 30%, ${tone}aa, transparent 62%)`,
                  }}
                />
                <span className="absolute right-3 top-3 rounded-full bg-black/45 px-2.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-xs">
                  {item.category}
                </span>
              </div>
              <div className="p-3">
                <p className="text-sm font-semibold text-foreground">
                  {item.title}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-border bg-surface-elevated p-5 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close preview"
              onClick={() => setSelected(null)}
              className="absolute right-3 top-3 rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="size-4" />
            </button>
            <div
              className="mb-4 h-56 rounded-xl"
              style={{
                background: `radial-gradient(circle at 30% 30%, ${selected.accent ?? "#6366f1"}bb, #0f172a)`,
              }}
            />
            <p className="text-xs font-medium uppercase tracking-wider text-primary">
              {selected.category}
            </p>
            <h4 className="mt-1 text-lg font-semibold text-foreground">
              {selected.title}
            </h4>
          </div>
        </div>
      )}
    </section>
  );
}
