import type { ComponentPropsWithRef, ReactNode } from "react";
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export type AlertVariant = "info" | "success" | "warning" | "danger";

export interface AlertProps extends ComponentPropsWithRef<"div"> {
  variant?: AlertVariant;
  title?: string;
  icon?: ReactNode;
  onDismiss?: () => void;
}

const VARIANT_STYLES: Record<AlertVariant, { container: string; icon: string }> = {
  info: {
    container: "border-primary/25 bg-primary-muted text-foreground",
    icon: "text-primary",
  },
  success: {
    container: "border-success/25 bg-success-muted text-foreground",
    icon: "text-success",
  },
  warning: {
    container: "border-warning/25 bg-warning-muted text-foreground",
    icon: "text-warning",
  },
  danger: {
    container: "border-destructive/25 bg-destructive-muted text-foreground",
    icon: "text-destructive",
  },
};

const DEFAULT_ICONS: Record<AlertVariant, typeof Info> = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  danger: XCircle,
};

export function Alert({
  variant = "info",
  title,
  icon,
  onDismiss,
  children,
  className,
  ...props
}: AlertProps) {
  const Icon = DEFAULT_ICONS[variant];
  const styles = VARIANT_STYLES[variant];
  const role = variant === "danger" || variant === "warning" ? "alert" : "status";

  return (
    <div
      role={role}
      className={cn(
        "flex items-start gap-3 rounded-xl border p-4 text-sm",
        styles.container,
        className
      )}
      {...props}
    >
      <span className={cn("mt-0.5 shrink-0", styles.icon)} aria-hidden="true">
        {icon ?? <Icon className="h-4 w-4" />}
      </span>

      <div className="min-w-0 flex-1 space-y-1">
        {title && <p className="font-semibold text-foreground">{title}</p>}
        <div className="leading-6 text-foreground/85">{children}</div>
      </div>

      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss alert"
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
