"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface TransparentHeroNavLink {
  label: string;
  href: string;
}

export interface TransparentHeroNavbarProps {
  brand: string;
  brandHref?: string;
  links: TransparentHeroNavLink[];
  ctaLabel?: string;
  ctaHref?: string;
  scrolled?: boolean;
  className?: string;
}

export function TransparentHeroNavbar({
  brand,
  brandHref = "/",
  links,
  ctaLabel,
  ctaHref = "#",
  scrolled = false,
  className,
}: TransparentHeroNavbarProps) {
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
        "@container w-full transition-colors duration-200",
        scrolled
          ? "border-b border-border bg-background/90 text-foreground backdrop-blur-md"
          : "bg-transparent text-white",
        className
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 @sm:px-6"
      >
        <Link
          href={brandHref}
          className="min-w-0 truncate rounded-sm text-base font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {brand}
        </Link>

        <ul className="hidden items-center gap-6 @2xl:flex">
          {links.map((link) => (
            <li key={`${link.href}-${link.label}`} className="shrink-0">
              <Link
                href={link.href}
                className={cn(
                  "whitespace-nowrap rounded-sm text-sm font-medium transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  scrolled ? "text-muted-foreground hover:text-foreground" : "text-white/85"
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
              className={cn(
                "hidden h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-lg px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring @2xl:inline-flex",
                scrolled
                  ? "bg-primary text-primary-foreground hover:bg-primary-hover"
                  : "border border-white/30 bg-white/15 text-white backdrop-blur-xs hover:bg-white/25"
              )}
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
            className={cn(
              "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring @2xl:hidden",
              scrolled
                ? "border-border bg-surface text-foreground hover:bg-muted"
                : "border-white/30 bg-white/10 text-white hover:bg-white/20"
            )}
          >
            <span aria-hidden="true" className="relative flex h-4 w-5 flex-col items-center justify-center">
              <span className={cn("block h-0.5 w-5 rounded-full bg-current transition-transform duration-200 motion-reduce:transition-none", open ? "translate-y-[1px] rotate-45" : "-translate-y-1.5")} />
              <span className={cn("block h-0.5 w-5 rounded-full bg-current transition-opacity duration-150 motion-reduce:transition-none", open ? "opacity-0" : "opacity-100")} />
              <span className={cn("block h-0.5 w-5 rounded-full bg-current transition-transform duration-200 motion-reduce:transition-none", open ? "-translate-y-[3px] -rotate-45" : "translate-y-1.5")} />
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <div
          id={menuId}
          className={cn(
            "border-t px-4 py-4 backdrop-blur-md animate-in fade-in-0 slide-in-from-top-1 duration-150 motion-reduce:animate-none @2xl:hidden",
            scrolled
              ? "border-border bg-background/95 text-foreground"
              : "border-white/15 bg-slate-950/90 text-white"
          )}
        >
          <ul className="space-y-1">
            {links.map((link) => (
              <li key={`${link.href}-${link.label}`}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    scrolled ? "hover:bg-muted" : "hover:bg-white/10"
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
              className={cn(
                "mt-3 flex h-10 w-full items-center justify-center rounded-lg px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                scrolled
                  ? "bg-primary text-primary-foreground hover:bg-primary-hover"
                  : "bg-white text-slate-950 hover:bg-slate-100"
              )}
            >
              {ctaLabel}
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
