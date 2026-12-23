"use client";

import { useId, useRef, useState } from "react";
import { ChevronDown, ArrowUpRight } from "lucide-react";

export interface MegaNavbarProps {
  brand: string;
  brandHref?: string;
  menuLabel?: string;
  groups: {
    heading: string;
    links: { label: string; href: string; description?: string }[];
  }[];
  ctaLabel?: string;
  ctaHref?: string;
}

export function MegaNavbar({
  brand,
  brandHref = "/",
  menuLabel = "Explore",
  groups,
  ctaLabel,
  ctaHref,
}: MegaNavbarProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  function close() {
    setOpen(false);
  }
  return (
    <nav
      aria-label={brand}
      className="w-full rounded-2xl border border-border bg-surface-elevated shadow-sm"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          event.stopPropagation();
          close();
          trigger.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <div className="flex flex-wrap items-center gap-3 p-4">
        <a
          href={brandHref}
          onClick={close}
          className="mr-auto min-w-0 break-words text-xl font-bold tracking-tight"
        >
          {brand}
        </a>
        <button
          ref={trigger}
          type="button"
          aria-controls={panelId}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex min-w-0 items-center gap-2 rounded-full bg-primary-muted px-4 py-2.5 text-sm font-semibold text-primary hover:underline"
        >
          <span className="break-words">{menuLabel}</span>
          <ChevronDown
            size={16}
            aria-hidden="true"
            className={
              "shrink-0 motion-safe:transition-transform " +
              (open ? "rotate-180" : "")
            }
          />
        </button>
        {ctaLabel && ctaHref && (
          <a
            className="min-w-0 break-words text-sm font-medium hover:underline"
            href={ctaHref}
            onClick={close}
          >
            {ctaLabel}
          </a>
        )}
      </div>
      <div
        id={panelId}
        inert={!open}
        className={
          "grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-300 " +
          (open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")
        }
      >
        <div className="min-h-0 overflow-hidden">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-4 border-t border-border p-4">
            {groups.map((group) => (
              <div key={group.heading} className="min-w-0 break-words">
                <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {group.heading}
                </p>
                {group.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={close}
                    className="group flex items-center justify-between gap-3 rounded-xl p-3 hover:bg-muted focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                  >
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold">
                        {link.label}
                      </span>
                      {link.description && (
                        <span className="mt-1 block text-xs text-muted-foreground">
                          {link.description}
                        </span>
                      )}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      size={16}
                      className="shrink-0 text-muted-foreground group-hover:text-primary motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                    />
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
