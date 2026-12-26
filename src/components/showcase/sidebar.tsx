"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Layers } from "lucide-react";
import { cn } from "@/lib/utils";
import { NavIcon } from "@/components/showcase/nav-icon";
import {
  LIBRARY_NAVIGATION,
  getCategoryCount, getSectionCount,
  getTotalItemCount,
} from "@/registry";

interface SidebarProps {
  onNavigate?: () => void;
  className?: string;
}

export function Sidebar({ onNavigate, className }: SidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState<string[]>([]);
  const groups = [...new Set(LIBRARY_NAVIGATION.map((item) => item.group))];
  const renderGroup = (label: string, items: typeof LIBRARY_NAVIGATION) => (
    <div key={label} className="space-y-1">
      <button
        type="button"
        aria-expanded={!collapsed.includes(label)}
        onClick={() =>
          setCollapsed((current) =>
            current.includes(label)
              ? current.filter((x) => x !== label)
              : [...current, label],
          )
        }
        className="flex w-full items-center justify-between rounded-lg px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground hover:text-foreground"
      >
        {label}
        <ChevronDown
          aria-hidden
          className={cn(
            "size-3.5 transition-transform",
            collapsed.includes(label) && "-rotate-90",
          )}
        />
      </button>
      <ul hidden={collapsed.includes(label)} className="space-y-0.5">
        {items.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          const count = item.href==="/application-ui" || item.href==="/sections" ? getSectionCount(item.href==="/application-ui") : item.category ? getCategoryCount(item.category) : null;

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex items-center justify-between gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "bg-primary-muted text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <NavIcon icon={item.icon} className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.title}</span>
                </span>
                {count !== null && (
                  <span
                    className={cn(
                      "rounded-md px-1.5 py-0.5 font-mono text-xs tabular-nums",
                      isActive
                        ? "bg-background/70 text-primary"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    {count}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <aside
      className={cn(
        "flex h-full flex-col border-r border-border bg-surface-elevated",
        className,
      )}
    >
      <div className="flex h-16 shrink-0 items-center gap-2.5 border-b border-border px-5">
        <Link
          href="/"
          onClick={onNavigate}
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
            <Layers className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-tight text-foreground">
              WebCraft UI
            </span>
            <span className="mt-0.5 text-[11px] text-muted-foreground">
              Component Library
            </span>
          </span>
        </Link>
      </div>

      <nav
        aria-label="Main navigation"
        className="flex-1 space-y-3 overflow-y-auto px-3 py-4"
      >
        {groups.map((group) =>
          renderGroup(
            group,
            LIBRARY_NAVIGATION.filter((item) => item.group === group),
          ),
        )}
      </nav>

      <p className="shrink-0 border-t border-border px-5 py-3 text-xs text-muted-foreground">
        {getTotalItemCount()} library items · {getCategoryCount("templates")}{" "}
        templates
      </p>
    </aside>
  );
}
