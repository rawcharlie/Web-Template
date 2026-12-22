import type { ComponentPropsWithRef, ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "soft"
  | "outline"
  | "ghost"
  | "success"
  | "warning"
  | "danger"
  | "link";

export type ButtonSize =
  | "xs"
  | "sm"
  | "md"
  | "lg"
  | "xl"
  | "icon-sm"
  | "icon"
  | "icon-lg";

export interface ButtonProps extends ComponentPropsWithRef<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  pill?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-primary-foreground shadow-sm hover:bg-primary-hover active:opacity-95",
  secondary:
    "bg-secondary text-secondary-foreground hover:bg-secondary-hover",
  soft:
    "bg-primary-muted text-primary hover:bg-primary/15",
  outline:
    "border border-border bg-surface-elevated text-foreground shadow-sm hover:bg-muted hover:border-border-strong",
  ghost:
    "text-foreground hover:bg-muted",
  success:
    "bg-success text-white shadow-sm hover:opacity-90 active:opacity-95",
  warning:
    "bg-warning text-white shadow-sm hover:opacity-90 active:opacity-95",
  danger:
    "bg-destructive text-destructive-foreground shadow-sm hover:opacity-90 active:opacity-95",
  link:
    "text-primary underline-offset-4 hover:underline h-auto px-0 py-0",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  xs: "h-7 px-2.5 text-xs gap-1 rounded-md",
  sm: "h-8 px-3 text-xs gap-1.5 rounded-md",
  md: "h-10 px-4 text-sm gap-2 rounded-lg",
  lg: "h-11 px-6 text-base gap-2 rounded-lg",
  xl: "h-12 px-7 text-base gap-2.5 rounded-xl",
  "icon-sm": "h-8 w-8 p-0 rounded-md",
  icon: "h-10 w-10 p-0 rounded-lg",
  "icon-lg": "h-11 w-11 p-0 rounded-lg",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  disabled = false,
  loading = false,
  pill = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  children,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const isIconSize = size === "icon" || size === "icon-sm" || size === "icon-lg";

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={cn(
        "inline-flex shrink-0 items-center justify-center whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        variant === "link" && !isIconSize && "h-auto px-0",
        pill && "rounded-full",
        fullWidth && "w-full",
        className
      )}
      {...props}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        leftIcon && (
          <span className="inline-flex shrink-0" aria-hidden="true">
            {leftIcon}
          </span>
        )
      )}
      {children}
      {!loading && rightIcon && (
        <span className="inline-flex shrink-0" aria-hidden="true">
          {rightIcon}
        </span>
      )}
    </button>
  );
}
