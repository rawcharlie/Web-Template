"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export interface NewsletterHeroCtaProps {
  title?: string;
  description?: string;
  buttonLabel?: string;
}

export function NewsletterHeroCta({
  title = "Ship faster with weekly UI drops",
  description = "Get newly released interactive blocks, shader recipes, and template kits straight in your inbox.",
  buttonLabel = "Subscribe",
}: NewsletterHeroCtaProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubmitted(true);
  }

  return (
    <section className="@container w-full bg-surface-elevated px-4 py-12 text-foreground sm:px-6">
      <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-surface p-6 @2xl:flex-row @2xl:items-center @2xl:p-8">
        <div className="max-w-lg space-y-1.5">
          <h2 className="text-xl font-semibold tracking-tight @xl:text-2xl">
            {title}
          </h2>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>

        {submitted ? (
          <p className="inline-flex items-center gap-2 rounded-xl border border-success/40 bg-success-muted px-4 py-2.5 text-sm font-medium text-success">
            <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
            Subscribed ({email})
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex w-full max-w-sm flex-col gap-2 @sm:flex-row"
          >
            <input
              type="email"
              required
              aria-label="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@studio.com"
              className="min-w-0 flex-1 rounded-lg border border-border bg-surface-elevated px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
            >
              {buttonLabel}
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
