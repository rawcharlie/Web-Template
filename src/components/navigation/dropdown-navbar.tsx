"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DropdownNavChild {
  label: string;
  href: string;
  description?: string;
}

export interface DropdownNavItem {
  label: string;
  href?: string;
  children?: DropdownNavChild[];
}

export interface DropdownNavbarProps {
  brand: string;
  brandHref?: string;
  items: DropdownNavItem[];
  ctaLabel?: string;
  ctaHref?: string;
  className?: string;
}

export function DropdownNavbar({
  brand,
  brandHref = "/",
  items,
  ctaLabel,
  ctaHref = "#",
  className,
}: DropdownNavbarProps) {
  const mobileMenuId = useId();
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!openLabel && !mobileOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenLabel(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenLabel(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [openLabel, mobileOpen]);

  return (
    <header
      className={cn(
        "@container w-full border-b border-border bg-surface-elevated",
        className
      )}
    >
      <nav
        ref={navRef}
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 @sm:px-6"
      >
        <Link
          href={brandHref}
          className="min-w-0 truncate rounded-sm text-base font-semibold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {brand}
        </Link>

        <ul className="hidden items-center gap-5 @2xl:flex">
          {items.map((item) => {
            if (!item.children || item.children.length === 0) {
              return (
                <li key={item.label} className="shrink-0">
                  <Link
                    href={item.href ?? "#"}
                    className="whitespace-nowrap rounded-sm text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            }

            const isOpen = openLabel === item.label;
            return (
              <li key={item.label} className="relative shrink-0">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() =>
                    setOpenLabel((prev) =>
                      prev === item.label ? null : item.label
                    )
                  }
                  className="inline-flex items-center gap-1 whitespace-nowrap rounded-sm text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-200 motion-reduce:transition-none",
                      isOpen && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="absolute left-0 top-full z-40 mt-3 w-64 rounded-xl border border-border bg-surface-elevated p-2 shadow-lg animate-in fade-in-0 zoom-in-95 slide-in-from-top-1 duration-150 motion-reduce:animate-none">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        onClick={() => setOpenLabel(null)}
                        className="block rounded-lg px-3 py-2 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <p className="text-sm font-medium text-foreground">
                          {child.label}
                        </p>
                        {child.description && (
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {child.description}
                          </p>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          {ctaLabel && (
            <Link
              href={ctaHref}
              className="hidden h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring @2xl:inline-flex"
            >
              {ctaLabel}
            </Link>
          )}
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls={mobileMenuId}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring @2xl:hidden"
          >
            <span aria-hidden="true" className="relative flex h-4 w-5 flex-col items-center justify-center">
              <span className={cn("block h-0.5 w-5 rounded-full bg-current transition-transform duration-200 motion-reduce:transition-none", mobileOpen ? "translate-y-[1px] rotate-45" : "-translate-y-1.5")} />
              <span className={cn("block h-0.5 w-5 rounded-full bg-current transition-opacity duration-150 motion-reduce:transition-none", mobileOpen ? "opacity-0" : "opacity-100")} />
              <span className={cn("block h-0.5 w-5 rounded-full bg-current transition-transform duration-200 motion-reduce:transition-none", mobileOpen ? "-translate-y-[3px] -rotate-45" : "translate-y-1.5")} />
            </span>
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          id={mobileMenuId}
          className="border-t border-border bg-surface-elevated px-4 py-4 animate-in fade-in-0 slide-in-from-top-1 duration-150 motion-reduce:animate-none @2xl:hidden"
        >
          <ul className="space-y-1">
            {items.map((item) => {
              if (!item.children || item.children.length === 0) {
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href ?? "#"}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }

              const expanded = mobileSubmenu === item.label;
              return (
                <li key={item.label} className="space-y-1">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() =>
                      setMobileSubmenu((prev) =>
                        prev === item.label ? null : item.label
                      )
                    }
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none",
                        expanded && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  {expanded && (
                    <ul className="ml-3 space-y-1 border-l border-border pl-3 animate-in fade-in-0 slide-in-from-top-1 duration-150 motion-reduce:animate-none">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <Link
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-lg px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
          {ctaLabel && (
            <Link
              href={ctaHref}
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex h-10 w-full items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              {ctaLabel}
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
