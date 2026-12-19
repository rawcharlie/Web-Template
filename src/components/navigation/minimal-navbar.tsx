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
  links: MinimalNavbarLink[];
  ctaLabel?: string;
  ctaHref?: string;
  className?: string;
}

export function MinimalNavbar({
  brand,
  brandHref = "/",
  links,
  ctaLabel,
  ctaHref = "#",
  className,
}: MinimalNavbarProps) {
  return (
    <header
      className={cn(
        "w-full border-b border-border bg-surface-elevated",
        className
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
      >
        <Link
          href={brandHref}
          className="text-base font-semibold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
        >
          {brand}
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <li key={`${link.href}-${link.label}`}>
              <Link
                href={link.href}
                aria-current={link.active ? "page" : undefined}
                className={cn(
                  "text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm",
                  link.active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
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
            className="inline-flex h-9 shrink-0 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {ctaLabel}
          </Link>
        )}
      </nav>
    </header>
  );
}
