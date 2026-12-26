"use client";
export function ScopeMatrix({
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
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
        {title}
      </h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      <table className="w-full text-left">
        <thead>
          <tr>
            <th>Scope</th>
            <th>Basic</th>
            <th>Pro</th>
          </tr>
        </thead>
        <tbody>
          {["Revisions", "Pages", "Support"].map((v, i) => (
            <tr key={v} className="border-t">
              <th className="py-4">{v}</th>
              <td>{["1", "3", "7 days"][i]}</td>
              <td>{["3", "10", "30 days"][i]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <a
        className="inline-flex rounded-full bg-zinc-100 px-5 py-3 font-medium text-zinc-950 shadow transition-transform hover:-translate-y-1"
        href={href}
      >
        {ctaLabel} →
      </a>
    </section>
  );
}
