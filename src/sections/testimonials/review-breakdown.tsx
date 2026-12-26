"use client";
export function ReviewBreakdown({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-10 sm:py-16">
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
        {title}
      </h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      {[82, 14, 3, 1, 0].map((n, i) => (
        <div className="my-3 flex items-center gap-4" key={i}>
          {5 - i} ★
          <progress className="flex-1 accent-amber-500" max={100} value={n} />
          {n}%
        </div>
      ))}
    </section>
  );
}
