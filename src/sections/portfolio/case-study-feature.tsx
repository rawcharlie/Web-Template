"use client";
import { Poster } from "@/sections/portfolio/work-showcase";
export function CaseStudyFeature({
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
      <div className="grid items-center gap-6 sm:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
          <Poster index={0} />
        </div>
        <div>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            {title}
          </h2>
          <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
          <div className="mb-4 border-y py-4">
            <strong className="text-4xl">+32%</strong> conversion
          </div>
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
