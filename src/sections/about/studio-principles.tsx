"use client";
export function StudioPrinciples({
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
      <div className="grid gap-3 sm:grid-cols-3">
        {["Prototype early", "Share the process", "Design for access"].map(
          (v, i) => (
            <article
              className="rounded-xl border p-5 transition-transform hover:-translate-y-1"
              key={v}
            >
              <small>0{i + 1}</small>
              <h3 className="mt-10 text-xl">{v}</h3>
            </article>
          ),
        )}
      </div>
    </section>
  );
}
