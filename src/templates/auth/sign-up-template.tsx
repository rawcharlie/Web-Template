"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Eye, EyeOff, Lock, Mail, Sparkles, User } from "lucide-react";
import { Alert } from "@/components/feedback/alert";
import { Checkbox } from "@/components/forms/checkbox";
import { Input } from "@/components/forms/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export interface SignUpPayload {
  fullName: string;
  email: string;
  password: string;
}

export interface SignUpTemplateProps {
  brandName?: string;
  signInHref?: string;
  onSubmit?: (payload: SignUpPayload) => void | Promise<void>;
}

function getPasswordStrength(password: string): {
  score: number;
  label: string;
  variant: "danger" | "warning" | "primary" | "success";
} {
  let score = 0;
  if (password.length >= 8) score += 25;
  if (/[A-Z]/.test(password)) score += 25;
  if (/[0-9]/.test(password)) score += 25;
  if (/[^A-Za-z0-9]/.test(password)) score += 25;

  if (score <= 25) return { score, label: "Weak", variant: "danger" };
  if (score === 50) return { score, label: "Fair", variant: "warning" };
  if (score === 75) return { score, label: "Good", variant: "primary" };
  return { score, label: "Strong", variant: "success" };
}

export function SignUpTemplate({
  brandName = "Workspace",
  signInHref = "/templates/preview/sign-in",
  onSubmit,
}: SignUpTemplateProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "validated" | "submitted">("idle");
  const [submitting, setSubmitting] = useState(false);

  const strength = getPasswordStrength(password);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }
    if (!acceptedTerms) {
      nextErrors.terms = "Please accept the terms to continue.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      return;
    }

    setSubmitting(true);
    try {
      const payload: SignUpPayload = {
        fullName: fullName.trim(),
        email: email.trim(),
        password,
      };
      // TODO (Step 1 - Create User Account): Post `payload` to your registration endpoint.
      // - Next.js API: await fetch("/api/auth/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      // - Spring Boot API: await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/register`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      // TODO (Step 2 - Password Hashing & DB Save): Hash the password on the server (BCrypt/Argon2),
      // check for duplicate emails, save the user in your database, and redirect to sign-in or verify email.
      if (onSubmit) {
        await onSubmit(payload);
        setStatus("submitted");
      } else {
        setStatus("validated");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="@container min-h-screen w-full bg-background text-foreground">
      <div className="grid min-h-screen @4xl:grid-cols-2">
        <div className="flex items-center justify-center px-5 py-12 @sm:px-8">
          <div className="w-full max-w-md space-y-6">
            <div className="space-y-2 text-center @4xl:text-left">
              <div className="mb-3 inline-flex items-center gap-2 @4xl:hidden">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-base font-semibold tracking-tight">
                  {brandName}
                </span>
              </div>
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Create an account
              </h1>
              <p className="text-sm text-muted-foreground">
                Get started with your free workspace in less than a minute.
              </p>
            </div>

            {status === "submitted" && (
              <Alert variant="success" title="Registration sent to handler">
                Account details were passed to your configured <code className="font-mono">onSubmit</code> handler.
              </Alert>
            )}
            {status === "validated" && (
              <Alert variant="info" title="Validated (demo mode)">
                All fields passed client-side checks. No account was created
                because no backend is attached.
              </Alert>
            )}

            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-4 rounded-2xl border border-border bg-surface-elevated p-6 shadow-sm"
            >
              <Input
                label="Full name"
                autoComplete="name"
                leftIcon={<User className="h-4 w-4" />}
                placeholder="Alex Rivera"
                value={fullName}
                onChange={(event) => {
                  setFullName(event.target.value);
                  if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: "" }));
                }}
                error={errors.fullName}
                required
              />

              <Input
                label="Email address"
                type="email"
                autoComplete="email"
                leftIcon={<Mail className="h-4 w-4" />}
                placeholder="you@example.com"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
                }}
                error={errors.email}
                required
              />

              <div className="space-y-2">
                <label
                  htmlFor="signup-password"
                  className="block text-sm font-medium text-foreground"
                >
                  Password <span className="text-destructive">*</span>
                </label>
                <div className="relative flex items-center">
                  <Lock
                    className="pointer-events-none absolute left-3 h-4 w-4 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <input
                    id="signup-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="At least 8 characters"
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      if (errors.password) {
                        setErrors((prev) => ({ ...prev, password: "" }));
                      }
                    }}
                    aria-invalid={errors.password ? true : undefined}
                    className="flex h-10 w-full rounded-lg border border-border bg-surface-elevated pl-9 pr-10 text-sm text-foreground placeholder:text-muted-foreground shadow-sm transition-colors focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/25"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-2 inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {password && (
                  <Progress
                    value={strength.score}
                    label={`Strength: ${strength.label}`}
                    variant={strength.variant}
                    size="sm"
                    showValue
                  />
                )}
                {errors.password && (
                  <p role="alert" className="text-xs text-destructive">
                    {errors.password}
                  </p>
                )}
              </div>

              <Input
                label="Confirm password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                leftIcon={<Lock className="h-4 w-4" />}
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(event) => {
                  setConfirmPassword(event.target.value);
                  if (errors.confirmPassword) {
                    setErrors((prev) => ({ ...prev, confirmPassword: "" }));
                  }
                }}
                error={errors.confirmPassword}
                required
              />

              <Checkbox
                label="I agree to the Terms of Service and Privacy Policy"
                checked={acceptedTerms}
                onChange={(event) => {
                  setAcceptedTerms(event.target.checked);
                  if (errors.terms) setErrors((prev) => ({ ...prev, terms: "" }));
                }}
                error={errors.terms}
              />

              <Button type="submit" className="w-full" loading={submitting}>
                Create account
              </Button>

              <p className="text-center text-xs text-muted-foreground">
                Already have an account?{" "}
                <Link
                  href={signInHref}
                  className="font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  Sign in
                </Link>
              </p>
            </form>
          </div>
        </div>

        <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-10 text-white @4xl:flex lg:p-14">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 backdrop-blur-xs">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-semibold tracking-tight">{brandName}</span>
          </div>

          <div className="max-w-md space-y-4">
            <Badge className="border-white/20 bg-white/10 text-blue-100">
              Demo Auth Template · Sign Up
            </Badge>
            <h2 className="text-3xl font-semibold tracking-tight">
              Launch faster with a clean client onboarding flow
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>• Live password strength indicator</li>
              <li>• Clear validation &amp; confirm-password checks</li>
              <li>• Ready to connect to Spring Boot, NextAuth, or Firebase</li>
            </ul>
          </div>

          <p className="text-xs text-slate-400">
            © 2026 {brandName}. Demo UI template.
          </p>
        </div>
      </div>
    </div>
  );
}
