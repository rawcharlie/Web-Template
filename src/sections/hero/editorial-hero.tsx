"use client";
import { Poster } from "@/sections/portfolio/work-showcase";
export function EditorialHero({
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
      <div className="grid items-end gap-6 sm:grid-cols-2">
        <div>
          <span className="font-mono">VOL. 04 / DESIGN</span>
          <div className="font-serif italic">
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
        <figure>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Poster index={0} />
          </div>
          <figcaption className="mt-2 text-xs">
            01 / Featured collection
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
