"use client";

export interface LogoCloudMarqueeProps {
  heading?: string;
}

const PARTNERS = [
  { name: "Northstar", shape: "M12 2L19 12L12 22L5 12Z" },
  { name: "Helios Labs", shape: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18Z" },
  { name: "Vektor", shape: "M4 18L12 4L20 18H4Z" },
  { name: "Monolith", shape: "M5 5h14v14H5z" },
  { name: "Kinetix", shape: "M4 12h16M12 4v16" },
  { name: "Meridian", shape: "M4 16L10 8l4 5 6-7" },
];

export function LogoCloudMarquee({
  heading = "Trusted by product teams & independent studios",
}: LogoCloudMarqueeProps) {
  return (
    <section className="@container w-full bg-surface px-4 py-10 text-foreground sm:px-6">
      <div className="mx-auto max-w-5xl space-y-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {heading}
        </p>
        <div className="grid grid-cols-2 gap-3 @md:grid-cols-3 @2xl:grid-cols-6">
          {PARTNERS.map((partner) => (
            <div
              key={partner.name}
              className="flex items-center justify-center gap-2 rounded-xl border border-border bg-surface-elevated px-3 py-3 text-sm font-semibold text-foreground/85"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-4 shrink-0 text-primary"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d={partner.shape} />
              </svg>
              <span className="truncate">{partner.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
