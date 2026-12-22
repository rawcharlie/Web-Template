"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Eye, EyeOff, Lock, Mail, ShieldCheck } from "lucide-react";
import { Alert } from "@/components/feedback/alert";
import { Checkbox } from "@/components/forms/checkbox";
import { Input } from "@/components/forms/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface SignInPayload {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface SignInTemplateProps {
  brandName?: string;
  signUpHref?: string;
  forgotPasswordHref?: string;
  onSubmit?: (payload: SignInPayload) => void | Promise<void>;
}

export function SignInTemplate({
  brandName = "Workspace",
  signUpHref = "/templates/preview/sign-up",
  forgotPasswordHref = "#forgot-password",
  onSubmit,
}: SignInTemplateProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [status, setStatus] = useState<"idle" | "validated" | "submitted">("idle");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: { email?: string; password?: string } = {};

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      return;
    }

    setSubmitting(true);
    try {
      const payload: SignInPayload = {
        email: email.trim(),
        password,
        rememberMe,
      };
      // TODO (Step 1 - Authenticate User): Send `payload` to your auth API instead of running in demo mode.
      // - Next.js API / Auth.js: await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      // - Spring Boot Security: await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/login`, { method: "POST", headers: { "Content-Type": "application/json" }, credentials: "include", body: JSON.stringify(payload) });
      // TODO (Step 2 - Session & Redirect): Verify credentials on the server, set an HttpOnly cookie/JWT,
      // show invalid-credential errors if `!res.ok`, and redirect to `/dashboard` with `router.push(...)`.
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
        <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-10 text-white @4xl:flex lg:p-14">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 backdrop-blur-xs">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-semibold tracking-tight">{brandName}</span>
          </div>

          <div className="max-w-md space-y-4">
            <Badge className="border-white/20 bg-white/10 text-blue-100">
              Demo Auth Template · Sign In
            </Badge>
            <h2 className="text-3xl font-semibold tracking-tight">
              Welcome back to your workspace
            </h2>
            <p className="text-sm leading-6 text-slate-300">
              Sign in to manage projects, review analytics, and collaborate with
              your team from one clean dashboard.
            </p>
          </div>

          <p className="text-xs text-slate-400">
            © 2026 {brandName}. Connect your real auth backend before launch.
          </p>
        </div>

        <div className="flex items-center justify-center px-5 py-12 @sm:px-8">
          <div className="w-full max-w-md space-y-6">
            <div className="space-y-2 text-center @4xl:text-left">
              <div className="mb-3 inline-flex items-center gap-2 @4xl:hidden">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-base font-semibold tracking-tight">
                  {brandName}
                </span>
              </div>
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Sign in
              </h1>
              <p className="text-sm text-muted-foreground">
                Enter your email and password to continue.
              </p>
            </div>

            {status === "submitted" && (
              <Alert variant="success" title="Credentials sent to handler">
                Your form data was passed to the configured <code className="font-mono">onSubmit</code> handler.
              </Alert>
            )}
            {status === "validated" && (
              <Alert variant="info" title="Validated (demo mode)">
                Fields passed client-side checks. No real login occurred because no
                authentication backend is attached.
              </Alert>
            )}

            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-4 rounded-2xl border border-border bg-surface-elevated p-6 shadow-sm"
            >
              <Input
                label="Email address"
                type="email"
                autoComplete="email"
                leftIcon={<Mail className="h-4 w-4" />}
                placeholder="you@example.com"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                error={errors.email}
                required
              />

              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="signin-password"
                    className="text-sm font-medium text-foreground"
                  >
                    Password <span className="text-destructive">*</span>
                  </label>
                  <Link
                    href={forgotPasswordHref}
                    className="text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative flex items-center">
                  <Lock
                    className="pointer-events-none absolute left-3 h-4 w-4 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <input
                    id="signin-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      if (errors.password) {
                        setErrors((prev) => ({ ...prev, password: undefined }));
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
                {errors.password && (
                  <p role="alert" className="text-xs text-destructive">
                    {errors.password}
                  </p>
                )}
              </div>

              <Checkbox
                label="Remember me on this device"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
              />

              <Button type="submit" className="w-full" loading={submitting}>
                Sign in
              </Button>

              <p className="text-center text-xs text-muted-foreground">
                Don&apos;t have an account?{" "}
                <Link
                  href={signUpHref}
                  className="font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  Create one
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
