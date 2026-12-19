import { useId } from "react";
import { cn } from "@/lib/utils";

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  name: string;
  legend?: string;
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  orientation?: "vertical" | "horizontal";
  error?: string;
  disabled?: boolean;
  className?: string;
}

export function RadioGroup({
  name,
  legend,
  options,
  value,
  defaultValue,
  onChange,
  orientation = "vertical",
  error,
  disabled = false,
  className,
}: RadioGroupProps) {
  const groupId = useId();
  const errorId = error ? `${groupId}-error` : undefined;
  const isControlled = value !== undefined;

  return (
    <fieldset
      aria-invalid={error ? true : undefined}
      aria-describedby={errorId}
      disabled={disabled}
      className={cn("space-y-2.5", className)}
    >
      {legend && (
        <legend className="text-sm font-medium text-foreground">{legend}</legend>
      )}

      <div
        className={cn(
          "flex gap-3",
          orientation === "vertical" ? "flex-col" : "flex-row flex-wrap gap-5"
        )}
      >
        {options.map((option) => {
          const optionId = `${groupId}-${option.value}`;
          const isOptionDisabled = disabled || Boolean(option.disabled);

          return (
            <div key={option.value} className="flex items-start gap-2.5">
              <div className="relative mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center">
                <input
                  id={optionId}
                  type="radio"
                  name={name}
                  value={option.value}
                  checked={isControlled ? value === option.value : undefined}
                  defaultChecked={
                    !isControlled ? defaultValue === option.value : undefined
                  }
                  onChange={
                    onChange ? (event) => onChange(event.target.value) : undefined
                  }
                  disabled={isOptionDisabled}
                  className={cn(
                    "peer h-4 w-4 cursor-pointer appearance-none rounded-full border border-border-strong bg-surface-elevated transition-colors checked:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50",
                    error && "border-destructive"
                  )}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute h-2 w-2 scale-0 rounded-full bg-primary transition-transform peer-checked:scale-100"
                />
              </div>

              <div className="space-y-0.5 leading-tight">
                <label
                  htmlFor={optionId}
                  className={cn(
                    "block text-sm font-medium text-foreground",
                    isOptionDisabled
                      ? "cursor-not-allowed opacity-60"
                      : "cursor-pointer"
                  )}
                >
                  {option.label}
                </label>
                {option.description && (
                  <p className="text-xs leading-5 text-muted-foreground">
                    {option.description}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {error && (
        <p id={errorId} role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}
    </fieldset>
  );
}
