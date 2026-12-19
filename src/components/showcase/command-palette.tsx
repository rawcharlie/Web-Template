"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CornerDownLeft, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { LIBRARY_NAVIGATION, REGISTRY_ITEMS } from "@/registry";
import type { LibraryCategory } from "@/types";

interface CommandEntry {
  id: string;
  label: string;
  description: string;
  group: "Pages" | "Library Items";
  href: string;
  badge?: string;
}

const CATEGORY_HREFS: Record<LibraryCategory, string> = {
  ui: "/components",
  forms: "/forms",
  feedback: "/components",
  navigation: "/navigation",
  sections: "/sections",
  templates: "/templates",
};

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const allEntries = useMemo<CommandEntry[]>(() => {
    const pages: CommandEntry[] = LIBRARY_NAVIGATION.map((item) => ({
      id: `page-${item.href}`,
      label: item.title,
      description: item.description ?? "",
      group: "Pages",
      href: item.href,
      badge: "Page",
    }));

    const items: CommandEntry[] = REGISTRY_ITEMS.map((item) => ({
      id: `item-${item.id}`,
      label: item.name,
      description: item.description,
      group: "Library Items",
      href:
        item.category === "templates"
          ? `/templates/preview/${item.id}`
          : CATEGORY_HREFS[item.category],
      badge: item.category,
    }));

    return [...pages, ...items];
  }, []);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return allEntries.slice(0, 14);
    return allEntries
      .filter(
        (entry) =>
          entry.label.toLowerCase().includes(normalized) ||
          entry.description.toLowerCase().includes(normalized) ||
          (entry.badge?.toLowerCase().includes(normalized) ?? false)
      )
      .slice(0, 16);
  }, [allEntries, query]);

  const safeActiveIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  useEffect(() => {
    if (!open) return;

    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0 ? 0 : (prev + 1) % filtered.length
        );
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0
            ? 0
            : (prev - 1 + filtered.length) % filtered.length
        );
      } else if (event.key === "Enter" && filtered[safeActiveIndex]) {
        event.preventDefault();
        router.push(filtered[safeActiveIndex].href);
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose, filtered, safeActiveIndex, router]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="fixed inset-0 bg-foreground/35 backdrop-blur-xs animate-in fade-in-0 duration-150 motion-reduce:animate-none"
        aria-hidden="true"
        onClick={onClose}
      />

      <div className="relative z-10 flex w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-border bg-surface-elevated shadow-lg animate-in fade-in-0 zoom-in-95 duration-150 motion-reduce:animate-none">
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Search
            className="h-4 w-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to any page, component, section, or template..."
            aria-label="Search library"
            className="h-8 flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-4 py-10 text-center text-sm text-muted-foreground">
              No matches for &ldquo;{query.trim()}&rdquo;.
            </p>
          ) : (
            <ul role="listbox" className="space-y-0.5">
              {filtered.map((entry, idx) => {
                const isActive = idx === safeActiveIndex;
                return (
                  <li key={entry.id} role="option" aria-selected={isActive}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => {
                        router.push(entry.href);
                        onClose();
                      }}
                      className={cn(
                        "flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
                        isActive
                          ? "bg-primary-muted text-foreground"
                          : "text-foreground hover:bg-muted"
                      )}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {entry.label}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {entry.description}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        {entry.badge && (
                          <span className="rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] capitalize text-muted-foreground">
                            {entry.badge}
                          </span>
                        )}
                        {isActive && (
                          <CornerDownLeft
                            className="h-3.5 w-3.5 text-primary"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface px-4 py-2 text-[11px] text-muted-foreground">
          <span>Use ↑ ↓ to navigate, Enter to open, Esc to close</span>
          <span className="font-mono">{REGISTRY_ITEMS.length} indexed items</span>
        </div>
      </div>
    </div>
  );
}
