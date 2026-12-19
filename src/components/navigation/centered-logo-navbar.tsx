import Link from "next/link";
import { cn } from "@/lib/utils";

export interface CenteredLogoNavLink {
  label: string;
  href: string;
  active?: boolean;
}

export interface CenteredLogoNavbarProps {
  brand: string;
  brandHref?: string;
  leftLinks: CenteredLogoNavLink[];
  rightLinks: CenteredLogoNavLink[];
  className?: string;
}

export function CenteredLogoNavbar({
  brand,
  brandHref = "/",
  leftLinks,
  rightLinks,
  className,
}: CenteredLogoNavbarProps) {
  const renderLinks = (items: CenteredLogoNavLink[]) => (
    <ul className="hidden items-center gap-5 md:flex">
      {items.map((link) => (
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
  );

  return (
    <header
      className={cn(
        "w-full border-b border-border bg-surface-elevated",
        className
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto grid h-16 max-w-6xl grid-cols-3 items-center gap-4 px-4 sm:px-6"
      >
        <div className="flex justify-start">{renderLinks(leftLinks)}</div>
        <div className="flex justify-center">
          <Link
            href={brandHref}
            className="text-base font-semibold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          >
            {brand}
          </Link>
        </div>
        <div className="flex justify-end">{renderLinks(rightLinks)}</div>
      </nav>
    </header>
  );
}
