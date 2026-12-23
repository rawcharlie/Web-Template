import { ArrowUpRight } from "lucide-react";

export interface ContactBannerProps {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export function ContactBanner({
  title,
  description,
  ctaLabel,
  ctaHref,
}: ContactBannerProps) {
  return (
    <section className="@container group relative isolate w-full overflow-hidden bg-[#21183f] text-white">
      <svg
        aria-hidden="true"
        viewBox="0 0 500 500"
        className="pointer-events-none absolute -right-32 top-1/2 -z-10 size-[32rem] -translate-y-1/2 opacity-50 motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-focus-within:rotate-12 motion-safe:group-hover:rotate-12 @2xl:opacity-90"
      >
        <circle cx="250" cy="250" r="194" fill="#5e42be" />
        {Array.from({ length: 24 }, (_, i) => (
          <ellipse
            key={i}
            cx="250"
            cy="140"
            rx="68"
            ry="130"
            transform={`rotate(${i * 15} 250 250)`}
            stroke={i % 2 ? "#d0c2ff" : "#9782ff"}
            strokeWidth="1.3"
            fill="none"
          />
        ))}
      </svg>
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-7 p-7 @2xl:flex-row @2xl:items-center @2xl:justify-between @2xl:p-14">
        <div className="min-w-0 max-w-xl break-words">
          <h2 className="text-3xl font-semibold tracking-tight @lg:text-5xl">
            {title}
          </h2>
          <p className="mt-4 max-w-md text-base leading-7 text-white/90">
            {description}
          </p>
        </div>
        <a
          href={ctaHref}
          className="inline-flex max-w-full items-center gap-3 rounded-full bg-[#e1ff96] px-5 py-3.5 font-semibold text-[#21183f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-safe:transition-transform motion-safe:hover:-translate-y-1 @2xl:max-w-[40%]"
        >
          <span className="min-w-0 break-words">{ctaLabel}</span>
          <ArrowUpRight aria-hidden="true" className="size-5 shrink-0" />
        </a>
      </div>
    </section>
  );
}
