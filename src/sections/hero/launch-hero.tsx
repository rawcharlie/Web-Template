"use client";
export function LaunchHero({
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
      <div className="relative overflow-hidden rounded-3xl bg-indigo-600 p-8 text-white">
        <div className="absolute -right-12 -top-8 size-56 animate-pulse rounded-full border-[48px] border-lime-300 motion-reduce:animate-none" />
        <div className="relative max-w-sm">
          <small>STUDIO / OPEN CALL</small>{" "}
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            {title}
          </h2>
          <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>{" "}
          <a
            className="inline-flex rounded-full bg-zinc-100 px-5 py-3 font-medium text-zinc-950 shadow transition-transform hover:-translate-y-1"
            href={href}
          >
            {ctaLabel} →
          </a>
        </div>
      </div>
    </section>
  );
}
