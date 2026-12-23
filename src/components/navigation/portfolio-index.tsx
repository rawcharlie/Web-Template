import { ArrowUpRight } from "lucide-react";

export interface PortfolioIndexProps {
  label?: string;
  links: { label: string; href: string; category?: string }[];
}

export function PortfolioIndex({
  links,
  label = "Selected work",
}: PortfolioIndexProps) {
  return (
    <nav
      aria-label={label}
      className="@container mx-auto w-full max-w-4xl rounded-2xl bg-[#191b1a] p-5 text-[#f7f5ea]"
    >
      <h3 className="mb-4 break-words text-xs font-semibold uppercase tracking-[0.2em] text-[#cdfc7a]">
        {label}
      </h3>
      <ol className="divide-y divide-white/20 border-y border-white/20">
        {links.map(({ href, label, category }, i) => (
          <li key={href}>
            <a
              href={href}
              className="group relative isolate flex items-center gap-3 overflow-hidden py-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#cdfc7a] hover:text-[#191b1a] focus-visible:text-[#191b1a] motion-safe:transition-colors @md:gap-6"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 origin-left scale-x-0 bg-[#cdfc7a] group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-safe:transition-transform motion-safe:duration-300"
              />
              <span aria-hidden="true" className="ml-2 font-mono text-xs">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-1 @md:flex-row @md:items-center @md:justify-between">
                <span className="min-w-0 break-words text-2xl font-medium tracking-tight motion-safe:transition-transform motion-safe:group-hover:translate-x-1 @md:text-4xl">
                  {label}
                </span>
                {category && (
                  <span className="min-w-0 break-words text-xs">
                    {category}
                  </span>
                )}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                size={24}
                className="mr-2 shrink-0 motion-safe:transition-transform motion-safe:group-hover:rotate-45 motion-safe:group-focus-visible:rotate-45"
              />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
