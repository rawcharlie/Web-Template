"use client";

import { Check } from "lucide-react";

export interface ChoiceChipsProps {
  legend: string;
  name: string;
  options: { label: string; value: string }[];
  defaultValues?: string[];
  disabled?: boolean;
  onToggle?: (value: string, checked: boolean) => void;
}

export function ChoiceChips({
  legend,
  name,
  options,
  defaultValues = [],
  disabled,
  onToggle,
}: ChoiceChipsProps) {
  return (
    <fieldset disabled={disabled} className="mx-auto w-full min-w-0 max-w-md">
      <legend className="mb-3 text-sm font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map(({ label, value }) => (
          <label key={value} className="relative max-w-full cursor-pointer">
            <input
              className="peer sr-only"
              type="checkbox"
              name={name}
              value={value}
              defaultChecked={defaultValues.includes(value)}
              onChange={
                onToggle
                  ? (event) => onToggle(value, event.target.checked)
                  : undefined
              }
            />
            <span className="flex min-h-11 items-center gap-2 rounded-full border border-border-strong bg-surface-elevated px-4 py-2 text-sm font-medium hover:border-primary peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-checked:border-primary peer-checked:bg-primary-muted peer-checked:text-primary peer-disabled:opacity-50 peer-checked:[&_svg]:scale-100 motion-safe:transition-colors">
              <span className="grid size-4 shrink-0 place-items-center rounded-full border border-current">
                <Check
                  aria-hidden="true"
                  strokeWidth={3}
                  size={12}
                  className="scale-0 motion-safe:transition-transform"
                />
              </span>
              <span className="min-w-0 break-words">{label}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
