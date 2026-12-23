"use client";

import { useId, useState, type ComponentPropsWithRef } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";

export interface PasswordFieldProps extends Omit<
  ComponentPropsWithRef<"input">,
  "type"
> {
  label?: string;
  error?: string;
  wrapperClassName?: string;
  onVisibilityChange?: (visible: boolean) => void;
}

export function PasswordField({
  label = "Password",
  id,
  autoComplete = "current-password",
  className = "",
  wrapperClassName = "max-w-sm",
  error,
  onVisibilityChange,
  ...props
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const generated = useId();
  const inputId = id ?? generated;
  return (
    <div className={`mx-auto w-full space-y-2 ${wrapperClassName}`}>
      <label htmlFor={inputId} className="block text-sm font-medium">
        {label}{" "}
        {props.required && (
          <span aria-hidden="true" className="text-destructive">
            *
          </span>
        )}
      </label>
      <div className="relative flex items-center">
        <input
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? inputId + "-error" : undefined}
          {...props}
          id={inputId}
          autoComplete={autoComplete}
          type={visible ? "text" : "password"}
          className={
            "peer h-12 w-full rounded-xl border border-border-strong bg-surface-elevated pl-11 pr-12 text-base outline-none focus:border-primary focus:ring-2 focus:ring-ring/20 disabled:opacity-60 aria-invalid:border-destructive " +
            className
          }
        />
        <LockKeyhole
          size={17}
          aria-hidden="true"
          className="pointer-events-none absolute left-4 text-muted-foreground peer-focus:text-primary motion-safe:transition-colors"
        />
        <button
          type="button"
          disabled={props.disabled}
          aria-controls={inputId}
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => {
            setVisible(!visible);
            onVisibilityChange?.(!visible);
          }}
          className="absolute right-1 grid size-10 place-items-center rounded-lg text-muted-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring motion-safe:active:scale-90 motion-safe:transition-transform"
        >
          {visible ? (
            <EyeOff aria-hidden="true" size={19} />
          ) : (
            <Eye aria-hidden="true" size={19} />
          )}
        </button>
      </div>
      {error && (
        <p
          id={inputId + "-error"}
          role="alert"
          className="text-xs text-destructive"
        >
          {error}
        </p>
      )}
    </div>
  );
}
