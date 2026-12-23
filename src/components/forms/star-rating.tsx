"use client";

import { useId } from "react";
import { Star } from "lucide-react";

export interface StarRatingProps {
  legend?: string;
  name?: string;
  defaultValue?: number;
  required?: boolean;
  disabled?: boolean;
  onRate?: (rating: number) => void;
}

export function StarRating({
  legend = "How was your experience?",
  name,
  defaultValue,
  required,
  disabled,
  onRate,
}: StarRatingProps) {
  const id = useId();
  return (
    <fieldset
      className="mx-auto min-w-0 max-w-full text-center"
      disabled={disabled}
    >
      <legend className="mb-3 text-sm font-medium">{legend}</legend>
      <div className="flex items-center justify-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <label
            key={star}
            className="relative grid h-12 w-11 min-w-0 cursor-pointer place-items-center rounded-lg text-border-strong has-checked:text-amber-500 has-[~label_input:checked]:text-amber-500 has-focus-visible:ring-2 has-focus-visible:ring-ring has-disabled:opacity-50 hover:text-amber-400 has-[~label:hover]:text-amber-400 motion-safe:transition-colors"
          >
            <input
              type="radio"
              className="peer sr-only"
              name={name ?? id}
              value={star}
              aria-label={star === 1 ? "1 star" : star + " stars"}
              defaultChecked={star === defaultValue}
              required={required}
              onChange={() => onRate?.(star)}
            />
            <Star
              size={32}
              aria-hidden="true"
              strokeWidth={1.5}
              className="max-w-full fill-current motion-safe:transition-transform motion-safe:peer-checked:scale-110 motion-safe:hover:-translate-y-1 motion-safe:hover:rotate-6"
            />
          </label>
        ))}
      </div>
    </fieldset>
  );
}
