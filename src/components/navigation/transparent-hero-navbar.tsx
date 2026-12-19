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
  return (
    <header
      className={cn(
        "w-full transition-colors duration-200",
        scrolled
          ? "border-b border-border bg-background/90 text-foreground backdrop-blur-md"
          : "bg-transparent text-white",
        className
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
      >
        <Link
          href={brandHref}
          className="text-base font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
        >
          {brand}
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <li key={`${link.href}-${link.label}`}>
              <Link
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm",
                  scrolled ? "text-muted-foreground hover:text-foreground" : "text-white/85"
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
            className={cn(
              "inline-flex h-9 shrink-0 items-center justify-center rounded-lg px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              scrolled
                ? "bg-primary text-primary-foreground hover:bg-primary-hover"
                : "border border-white/30 bg-white/15 text-white backdrop-blur-xs hover:bg-white/25"
            )}
          >
            {ctaLabel}
          </Link>
        )}
      </nav>
    </header>
  );
}
