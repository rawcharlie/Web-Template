"use client";

import { useEffect, useId, useRef, useState } from "react";

export interface CodeFieldProps {
  label?: string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  onValueChange?: (digits: string) => void;
}

export function CodeField({
  label = "Verification code",
  name = "code",
  disabled,
  required,
  onValueChange,
}: CodeFieldProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [length, setLength] = useState(0);
  useEffect(() => {
    const field = input.current;
    if (!field) return;
    const reset = (event: Event) => {
      if (event.target === field.form)
        queueMicrotask(() => setLength(field.value.length));
    };
    field.ownerDocument.addEventListener("reset", reset);
    return () => field.ownerDocument.removeEventListener("reset", reset);
  }, []);
  return (
    <div className="mx-auto w-full max-w-sm space-y-2">
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="[0-9]{6}"
        required={required}
        disabled={disabled}
        aria-describedby={id + "-help"}
        ref={input}
        onChange={(event) => {
          const next = event.target.value.replace(/[^0-9]/g, "").slice(0, 6);
          if (event.target.value !== next) event.target.value = next;
          setLength(next.length);
          onValueChange?.(next);
        }}
        className="h-14 w-full rounded-xl border border-border-strong bg-surface-elevated pl-[0.4em] text-center font-mono text-2xl tracking-[0.4em] outline-none focus:border-primary focus:ring-2 focus:ring-ring/20 disabled:opacity-60"
      />
      <div aria-hidden="true" className="grid grid-cols-6 gap-1.5">
        {Array.from({ length: 6 }, (_, i) => (
          <span
            key={i}
            className={
              "h-1 rounded-full motion-safe:transition-colors " +
              (i < length ? "bg-primary" : "bg-muted")
            }
          />
        ))}
      </div>
      <p className="text-xs text-muted-foreground" id={id + "-help"}>
        Enter or paste six digits.
      </p>
    </div>
  );
}
