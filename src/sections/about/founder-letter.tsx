"use client";
export function FounderLetter({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-10 sm:py-16">
      <div className="mx-auto max-w-xl border-l-4 border-amber-400 pl-6 font-serif">
        <small>LETTER / 01</small>
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
          {title}
        </h2>
        <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
        <details>
          <summary className="cursor-pointer">Read the full letter</summary>
          <p className="my-4">
            We bring users into every sprint, from the first sketch through
            launch. Their feedback decides what stays.
          </p>
        </details>
        <p className="mt-6 text-xl italic">Alex Morgan</p>
      </div>
    </section>
  );
}
