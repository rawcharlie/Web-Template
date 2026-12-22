"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface NewsletterFooterColumn {
  title: string;
  links: Array<{ label: string; href: string }>;
}

export interface NewsletterFooterProps {
  brand: string;
  description?: string;
  newsletterTitle?: string;
  newsletterDescription?: string;
  columns: NewsletterFooterColumn[];
  copyright: string;
  onSubscribe?: (email: string) => void | Promise<void>;
  className?: string;
}

export function NewsletterFooter({
  brand,
  description,
  newsletterTitle = "Subscribe to updates",
  newsletterDescription = "Receive periodic product news and template releases.",
  columns,
  copyright,
  onSubscribe,
  className,
}: NewsletterFooterProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "validated" | "submitted">(
    "idle"
  );
  const [message, setMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    // TODO (Step 1 - Save Subscriber): Pass `onSubscribe` or call your backend API here
    // to save `trimmed` email in your database or email marketing tool (Resend/Mailchimp).
    // - Next.js API: await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: trimmed }) });
    // - Spring Boot: await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/newsletter`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: trimmed }) });
    // TODO (Step 2 - Duplicate Check): Handle HTTP 409 / server errors gracefully before clearing the input.
    if (onSubscribe) {
      await onSubscribe(trimmed);
      setStatus("submitted");
      setMessage("Your subscription request was passed to the handler.");
    } else {
      setStatus("validated");
      setMessage("Email validated (demo mode — no backend handler connected).");
    }
    setEmail("");
  };

  return (
    <footer
      className={cn(
        "@container w-full border-t border-border bg-surface-elevated text-foreground",
        className
      )}
    >
      <div className="mx-auto max-w-6xl px-4 py-10 @sm:px-6 @sm:py-12">
        <div className="grid gap-8 @4xl:grid-cols-12 @4xl:gap-10">
          <div className="space-y-4 @4xl:col-span-5">
            <div className="space-y-2">
              <p className="text-base font-semibold tracking-tight">{brand}</p>
              {description && (
                <p className="max-w-sm text-sm leading-6 text-muted-foreground">
                  {description}
                </p>
              )}
            </div>

            <form onSubmit={handleSubmit} noValidate className="max-w-sm space-y-2">
              <p className="text-sm font-medium text-foreground">
                {newsletterTitle}
              </p>
              <p className="text-xs text-muted-foreground">
                {newsletterDescription}
              </p>
              <div className="flex flex-col gap-2 pt-1 @md:flex-row">
                <input
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="you@example.com"
                  aria-label="Email address"
                  aria-invalid={status === "error" ? true : undefined}
                  className="h-10 flex-1 rounded-lg border border-border bg-surface px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/25"
                />
                <button
                  type="submit"
                  className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Subscribe
                </button>
              </div>
              {status !== "idle" && message && (
                <p
                  role={status === "error" ? "alert" : "status"}
                  className={cn(
                    "text-xs",
                    status === "error" ? "text-destructive" : "text-success"
                  )}
                >
                  {message}
                </p>
              )}
            </form>
          </div>

          <div className="grid grid-cols-2 gap-6 @lg:grid-cols-3 @lg:gap-8 @4xl:col-span-7">
            {columns.map((column) => (
              <div key={column.title} className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                  {column.title}
                </h3>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={`${link.href}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-xs text-muted-foreground">
          {copyright}
        </div>
      </div>
    </footer>
  );
}
