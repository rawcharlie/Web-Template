import type { ComponentPropsWithRef } from "react";

export interface FloatingFieldProps extends Omit<
  ComponentPropsWithRef<"input">,
  "type" | "placeholder"
> {
  label: string;
  type?: "text" | "email" | "tel" | "url" | "search";
}

export function FloatingField({
  label,
  type = "text",
  className = "",
  ...props
}: FloatingFieldProps) {
  return (
    <label className="relative mx-auto block w-full max-w-sm">
      <input
        {...props}
        type={type}
        placeholder=" "
        className={
          "peer block h-14 w-full rounded-xl border border-border-strong bg-surface-elevated px-4 pb-1 pt-5 text-base text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-ring/20 disabled:opacity-60 aria-invalid:border-destructive motion-safe:transition-colors " +
          className
        }
      />
      <span className="pointer-events-none absolute inset-x-4 top-2 origin-left scale-75 truncate text-base font-medium leading-5 text-muted-foreground peer-placeholder-shown:translate-y-2.5 peer-placeholder-shown:scale-100 peer-focus:translate-y-0 peer-focus:scale-75 peer-focus:text-primary peer-aria-invalid:text-destructive motion-safe:transition-all motion-safe:duration-200">
        {label}
        {props.required && <span aria-hidden="true"> *</span>}
      </span>
    </label>
  );
}
