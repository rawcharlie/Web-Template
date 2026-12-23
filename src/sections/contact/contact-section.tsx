"use client";

import { useState, type FormEvent } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { Alert } from "@/components/feedback/alert";
import { Input } from "@/components/forms/input";
import { Textarea } from "@/components/forms/textarea";
import { Button } from "@/components/ui/button";

export interface ContactFormPayload {
  name: string;
  email: string;
  message: string;
}

export interface ContactSectionProps {
  title: string;
  description?: string;
  email?: string;
  phone?: string;
  address?: string;
  hours?: string[];
  submitLabel?: string;
  onSubmit?: (payload: ContactFormPayload) => void | Promise<void>;
  className?: string;
}

export function ContactSection({
  title,
  description,
  email,
  phone,
  address,
  hours = [],
  submitLabel = "Send Message",
  onSubmit,
  className,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Partial<ContactFormPayload>>({});
  const [status, setStatus] = useState<
    "idle" | "validated" | "submitted" | "failed" | "sending"
  >("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Partial<ContactFormPayload> = {};

    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (
      !senderEmail.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())
    ) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      nextErrors.message = "Please enter at least 10 characters.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      return;
    }

    const payload: ContactFormPayload = {
      name: name.trim(),
      email: senderEmail.trim(),
      message: message.trim(),
    };

    // TODO (Step 1 - Connect Backend): Wire `onSubmit` (or replace this else block)
    // to send `payload` to your API and store the inquiry/feedback in a database.
    // - Next.js API example:
    //   await fetch("/api/contact", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify(payload),
    //   });
    // - Spring Boot API example:
    //   await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/contact`, {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify(payload),
    //   });
    // TODO (Step 2 - Error Handling): Check `if (!res.ok)` and display a server error before resetting fields.
    if (onSubmit) {
      if (status === "sending") return;
      setStatus("sending");
      try {
        await onSubmit(payload);
      } catch {
        setStatus("failed");
        return;
      }
      setStatus("submitted");
    } else {
      setStatus("validated");
    }

    setName("");
    setSenderEmail("");
    setMessage("");
  };

  return (
    <section
      className={cn(
        "@container w-full bg-surface-elevated px-5 py-12 @sm:px-6 @2xl:py-16",
        className,
      )}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 @4xl:grid-cols-12 @4xl:gap-10">
        <div className="space-y-6 @4xl:col-span-5">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground @lg:text-3xl">
              {title}
            </h2>
            {description && (
              <p className="text-sm leading-6 text-muted-foreground @lg:text-base">
                {description}
              </p>
            )}
          </div>

          <ul className="space-y-4 text-sm [overflow-wrap:anywhere]">
            {email && (
              <li className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span className="text-foreground">{email}</span>
              </li>
            )}
            {phone && (
              <li className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span className="text-foreground">{phone}</span>
              </li>
            )}
            {address && (
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span className="text-foreground">{address}</span>
              </li>
            )}
            {hours.length > 0 && (
              <li className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <ul className="space-y-1 text-muted-foreground">
                  {hours.map((entry) => (
                    <li key={entry}>{entry}</li>
                  ))}
                </ul>
              </li>
            )}
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4 rounded-2xl border border-border bg-surface p-5 shadow-sm @lg:p-6 @4xl:col-span-7"
        >
          {status === "failed" && (
            <p role="alert">
              Delivery failed. Please try again or contact us directly.
            </p>
          )}
          {status === "sending" && <p role="status">Sending…</p>}
          {status === "submitted" && (
            <Alert variant="success" title="Submission handled">
              Your message was passed to the configured submission handler.
            </Alert>
          )}
          {status === "validated" && (
            <Alert variant="info" title="Form validated (demo mode)">
              All fields passed client-side validation. No message was sent
              because no backend handler is attached.
            </Alert>
          )}

          <div className="grid gap-4 @lg:grid-cols-2">
            <Input
              label="Full name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Your name"
              error={errors.name}
              required
            />
            <Input
              label="Email address"
              type="email"
              value={senderEmail}
              onChange={(event) => setSenderEmail(event.target.value)}
              placeholder="you@example.com"
              error={errors.email}
              required
            />
          </div>

          <Textarea
            label="Message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Share details about your inquiry..."
            error={errors.message}
            rows={4}
            required
          />

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            {!onSubmit && (
              <p className="text-xs text-muted-foreground">
                Preview only. Your message will not be sent.
              </p>
            )}
            <Button
              type="submit"
              loading={status === "sending"}
              className="h-auto min-h-11 max-w-full whitespace-normal py-2"
            >
              {submitLabel}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
