import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface SidebarNavLink {
  label: string;
  href: string;
  active?: boolean;
  badge?: string | number;
  icon?: ReactNode;
}

export interface SidebarNavGroup {
  label: string;
  items: SidebarNavLink[];
}

export interface SidebarNavProps {
  header?: ReactNode;
  groups: SidebarNavGroup[];
  footer?: ReactNode;
  className?: string;
}

export function SidebarNav({
  header,
  groups,
  footer,
  className,
}: SidebarNavProps) {
  return (
    <aside
      className={cn(
        "flex w-64 max-w-full flex-col rounded-xl border border-border bg-surface-elevated",
        className
      )}
    >
      {header && (
        <div className="border-b border-border px-4 py-4">{header}</div>
      )}

      <nav aria-label="Sidebar navigation" className="flex-1 space-y-5 p-3">
        {groups.map((group) => (
          <div key={group.label} className="space-y-1">
            <p className="px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {group.label}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => (
                <li key={`${item.href}-${item.label}`}>
                  <Link
                    href={item.href}
                    aria-current={item.active ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      item.active
                        ? "bg-primary-muted text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      {item.icon && (
                        <span className="inline-flex shrink-0" aria-hidden="true">
                          {item.icon}
                        </span>
                      )}
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.badge !== undefined && (
                      <span className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-xs text-muted-foreground">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {footer && <div className="border-t border-border p-4">{footer}</div>}
    </aside>
  );
}
