"use client";
export function ReleaseLog({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="mx-auto w-full max-w-2xl rounded-2xl border p-5 shadow-sm sm:p-7">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      {[
        "2.3 · Faster exports",
        "2.2 · Project folders",
        "2.1 · Shared themes",
      ].map((v, i) => (
        <details className="border-t py-4" key={v} open={i === 0}>
          <summary className="cursor-pointer font-medium">{v}</summary>
          <p className="mt-3 opacity-75">
            {
              [
                "Only modified assets need processing.",
                "Group work by client.",
                "Reuse your palette between projects.",
              ][i]
            }
          </p>
        </details>
      ))}
    </section>
  );
}
