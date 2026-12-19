"use client";

import { useEffect, useRef, useState } from "react";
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
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!openLabel) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenLabel(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenLabel(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [openLabel]);

  return (
    <header
      className={cn(
        "w-full border-b border-border bg-surface-elevated",
        className
      )}
    >
      <nav
        ref={navRef}
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
      >
        <Link
          href={brandHref}
          className="text-base font-semibold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
        >
          {brand}
        </Link>

        <ul className="hidden items-center gap-5 md:flex">
          {items.map((item) => {
            if (!item.children || item.children.length === 0) {
              return (
                <li key={item.label}>
                  <Link
                    href={item.href ?? "#"}
                    className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            }

            const isOpen = openLabel === item.label;
            return (
              <li key={item.label} className="relative">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() =>
                    setOpenLabel((prev) =>
                      prev === item.label ? null : item.label
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-sm text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform",
                      isOpen && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="absolute left-0 top-full z-40 mt-3 w-64 rounded-xl border border-border bg-surface-elevated p-2 shadow-lg">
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

        {ctaLabel && (
          <Link
            href={ctaHref}
            className="inline-flex h-9 shrink-0 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {ctaLabel}
          </Link>
        )}
      </nav>
    </header>
  );
}
