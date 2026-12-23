"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export interface PillNavbarProps {
  brand: string;
  brandHref?: string;
  links: { label: string; href: string }[];
  currentHref?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function PillNavbar({
  brand,
  brandHref = "/",
  links,
  currentHref,
  ctaLabel,
  ctaHref,
}: PillNavbarProps) {
  const id = useId();
  const reduce = useReducedMotion();
  const [selected, select] = useState(links[0]?.href);
  return (
    <nav aria-label={brand} className="@container w-full">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-border bg-surface-elevated p-3 shadow-sm">
        <a
          href={brandHref}
          onClick={() => select(links[0]?.href)}
          className="min-w-0 break-words px-2 text-lg font-bold tracking-tight"
        >
          {brand}
        </a>
        <div className="order-last flex w-full flex-wrap justify-center gap-1 rounded-3xl bg-muted p-1 @3xl:order-none @3xl:w-auto">
          {links.map(({ href, label }, index) => {
            const active =
              links.findIndex(
                (link) => link.href === (currentHref ?? selected),
              ) === index;
            return (
              <a
                key={`${label}-${href}`}
                href={href}
                aria-current={active ? "location" : undefined}
                onClick={() => select(href)}
                className="relative isolate max-w-full break-words rounded-full px-4 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-[current=location]:text-primary-foreground"
              >
                {active && (
                  <motion.span
                    layoutId={reduce ? undefined : id}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-primary shadow-sm"
                  />
                )}
                {label}
              </a>
            );
          })}
        </div>
        {ctaLabel && ctaHref && (
          <a
            className="inline-flex min-w-0 items-center gap-1.5 rounded-full bg-foreground px-4 py-2.5 text-sm font-medium text-background"
            href={ctaHref}
          >
            <span className="break-words">{ctaLabel}</span>
            <ArrowUpRight size={16} aria-hidden="true" className="shrink-0" />
          </a>
        )}
      </div>
    </nav>
  );
}
