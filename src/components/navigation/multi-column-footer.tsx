import Link from "next/link";
import { cn } from "@/lib/utils";

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface MultiColumnFooterProps {
  brand: string;
  description?: string;
  columns: FooterColumn[];
  copyright: string;
  bottomLinks?: FooterLink[];
  className?: string;
}

export function MultiColumnFooter({
  brand,
  description,
  columns,
  copyright,
  bottomLinks = [],
  className,
}: MultiColumnFooterProps) {
  return (
    <footer
      className={cn(
        "@container w-full border-t border-border bg-surface-elevated text-foreground",
        className
      )}
    >
      <div className="mx-auto max-w-6xl px-4 py-10 @sm:px-6 @sm:py-12">
        <div className="grid gap-8 @2xl:grid-cols-2 @4xl:grid-cols-12 @4xl:gap-10">
          <div className="space-y-3 @4xl:col-span-4">
            <p className="text-base font-semibold tracking-tight">{brand}</p>
            {description && (
              <p className="max-w-xs text-sm leading-6 text-muted-foreground">
                {description}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-6 @lg:grid-cols-3 @lg:gap-8 @4xl:col-span-8">
            {columns.map((column) => (
              <div key={column.title} className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                  {column.title}
                </h3>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={`${link.href}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground @lg:flex-row @lg:items-center">
          <p>{copyright}</p>
          {bottomLinks.length > 0 && (
            <ul className="flex flex-wrap items-center gap-5">
              {bottomLinks.map((link) => (
                <li key={`${link.href}-${link.label}`}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}
