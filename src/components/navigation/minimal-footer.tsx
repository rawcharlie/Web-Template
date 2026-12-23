import Link from "next/link";
import { cn } from "@/lib/utils";

export interface MinimalFooterLink {
  label: string;
  href: string;
}

export interface MinimalFooterProps {
  brand: string;
  links: MinimalFooterLink[];
  copyright: string;
  className?: string;
}

export function MinimalFooter({
  brand,
  links,
  copyright,
  className,
}: MinimalFooterProps) {
  return (
    <footer
      className={cn(
        "@container w-full border-t border-border bg-surface-elevated text-foreground",
        className,
      )}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 @lg:flex-row @lg:items-center @sm:px-6">
        <div className="flex min-w-0 flex-col gap-1 break-words @lg:flex-row @lg:items-center @lg:gap-4">
          <span className="text-sm font-semibold tracking-tight">{brand}</span>
          <span className="text-xs text-muted-foreground">{copyright}</span>
        </div>
        <nav aria-label="Footer" className="shrink-0">
          <ul className="flex flex-wrap items-center gap-5">
            {links.map((link) => (
              <li key={`${link.href}-${link.label}`}>
                <Link
                  href={link.href}
                  className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
