"use client";

import { type ReactNode, useEffect, useId, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface MinimalNavbarLink {
  label: string;
  href: string;
  active?: boolean;
}

export interface MinimalNavbarProps {
  brand: string;
  brandHref?: string;
  brandIcon?: ReactNode;
  brandClassName?: string;
  links: MinimalNavbarLink[];
  ctaLabel?: string;
  ctaHref?: string;
  className?: string;
}

export function MinimalNavbar({
  brand,
  brandHref = "/",
  brandIcon,
  brandClassName,
  links,
  ctaLabel,
  ctaHref = "#",
  className,
}: MinimalNavbarProps) {
  const menuId = useId();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <header
      className={cn(
        "@container w-full border-b border-border bg-surface-elevated",
        className,
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 @sm:px-6"
      >
        <Link
          href={brandHref}
          className={cn(
            "flex min-w-0 items-center gap-2 rounded-sm text-base font-semibold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            brandClassName,
          )}
        >
          {brandIcon}
          <span className="truncate">{brand}</span>
        </Link>

        <ul className="hidden items-center gap-6 @2xl:flex">
          {links.map((link) => (
            <li key={`${link.href}-${link.label}`} className="shrink-0">
              <Link
                href={link.href}
                aria-current={link.active ? "page" : undefined}
                className={cn(
                  "whitespace-nowrap rounded-sm text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  link.active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          {ctaLabel && (
            <Link
              href={ctaHref}
              className="hidden h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring @2xl:inline-flex"
            >
              {ctaLabel}
            </Link>
          )}
          <button
            type="button"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring @2xl:hidden"
          >
            <span
              aria-hidden="true"
              className="relative flex h-4 w-5 flex-col items-center justify-center"
            >
              <span
                className={cn(
                  "block h-0.5 w-5 rounded-full bg-current transition-transform duration-200 motion-reduce:transition-none",
                  open ? "translate-y-[1px] rotate-45" : "-translate-y-1.5",
                )}
              />
              <span
                className={cn(
                  "block h-0.5 w-5 rounded-full bg-current transition-opacity duration-150 motion-reduce:transition-none",
                  open ? "opacity-0" : "opacity-100",
                )}
              />
              <span
                className={cn(
                  "block h-0.5 w-5 rounded-full bg-current transition-transform duration-200 motion-reduce:transition-none",
                  open ? "-translate-y-[3px] -rotate-45" : "translate-y-1.5",
                )}
              />
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <div
          id={menuId}
          className="border-t border-border bg-surface-elevated px-4 py-4 animate-in fade-in-0 slide-in-from-top-1 duration-150 motion-reduce:animate-none @2xl:hidden"
        >
          <ul className="space-y-1">
            {links.map((link) => (
              <li key={`${link.href}-${link.label}`}>
                <Link
                  href={link.href}
                  aria-current={link.active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    link.active
                      ? "bg-primary-muted text-primary"
                      : "text-foreground hover:bg-muted",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          {ctaLabel && (
            <Link
              href={ctaHref}
              onClick={() => setOpen(false)}
              className="mt-3 flex h-10 w-full items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {ctaLabel}
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
