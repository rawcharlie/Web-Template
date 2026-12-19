import { useId, type ComponentPropsWithRef } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CheckboxProps
  extends Omit<ComponentPropsWithRef<"input">, "type"> {
  label: string;
  description?: string;
  error?: string;
  wrapperClassName?: string;
}

export function Checkbox({
  id,
  label,
  description,
  error,
  className,
  wrapperClassName,
  disabled,
  ...props
}: CheckboxProps) {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;
  const descriptionId = description ? `${checkboxId}-desc` : undefined;
  const errorId = error ? `${checkboxId}-error` : undefined;
  const describedBy =
    [errorId, descriptionId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("space-y-1", wrapperClassName)}>
      <div className="flex items-start gap-2.5">
        <div className="relative mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center">
          <input
            id={checkboxId}
            type="checkbox"
            disabled={disabled}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={cn(
              "peer h-4 w-4 cursor-pointer appearance-none rounded border border-border-strong bg-surface-elevated transition-colors checked:border-primary checked:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50",
              error && "border-destructive",
              className
            )}
            {...props}
          />
          <Check
            className="pointer-events-none absolute h-3 w-3 text-primary-foreground opacity-0 transition-opacity peer-checked:opacity-100"
            strokeWidth={3}
            aria-hidden="true"
          />
        </div>

        <div className="space-y-0.5 leading-tight">
          <label
            htmlFor={checkboxId}
            className={cn(
              "block text-sm font-medium text-foreground",
              disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"
            )}
          >
            {label}
          </label>
          {description && (
            <p id={descriptionId} className="text-xs leading-5 text-muted-foreground">
              {description}
            </p>
          )}
        </div>
      </div>

      {error && (
        <p id={errorId} role="alert" className="pl-6.5 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
