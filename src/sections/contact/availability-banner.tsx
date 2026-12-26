"use client";
export function AvailabilityBanner({
  title,
  description,
  ctaLabel,
  href,
}: {
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
}) {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-10 sm:py-16">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-zinc-950 p-6 text-white">
        <div>
          <span className="inline-block size-3 animate-pulse rounded-full bg-emerald-400 motion-reduce:animate-none" />{" "}
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            {title}
          </h2>
          <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
        </div>
        <a
          className="inline-flex rounded-full bg-zinc-100 px-5 py-3 font-medium text-zinc-950 shadow transition-transform hover:-translate-y-1"
          href={href}
        >
          {ctaLabel} →
        </a>
      </div>
    </section>
  );
}
