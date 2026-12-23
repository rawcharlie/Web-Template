"use client";

import { useEffect, useId, useRef, useState } from "react";

export interface BudgetSliderProps {
  label?: string;
  name?: string;
  currency?: string;
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: number;
  disabled?: boolean;
  onValueChange?: (amount: number) => void;
}

export function BudgetSlider({
  label = "Project budget",
  name = "budget",
  currency = "$",
  min = 500,
  max = 10000,
  step = 100,
  defaultValue = 3500,
  disabled,
  onValueChange,
}: BudgetSliderProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [amount, setAmount] = useState(defaultValue);
  const format = (n: number) => currency + n.toLocaleString("en-US");
  useEffect(() => {
    const range = input.current;
    if (!range) return;
    const sync = () => queueMicrotask(() => setAmount(range.valueAsNumber));
    sync();
    const reset = (event: Event) => {
      if (event.target === range.form) sync();
    };
    range.ownerDocument.addEventListener("reset", reset);
    return () => range.ownerDocument.removeEventListener("reset", reset);
  }, [min, max, step, defaultValue]);
  return (
    <div className="mx-auto w-full max-w-md space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        <output
          htmlFor={id}
          className="rounded-lg bg-primary-muted px-3 py-1.5 font-semibold tabular-nums text-primary"
        >
          {format(amount)}
        </output>
      </div>
      <input
        ref={input}
        id={id}
        name={name}
        type="range"
        min={min}
        max={max}
        step={step}
        defaultValue={defaultValue}
        disabled={disabled}
        aria-valuetext={format(amount)}
        onChange={(event) => {
          const n = event.target.valueAsNumber;
          setAmount(n);
          onValueChange?.(n);
        }}
        className="block h-8 w-full cursor-pointer accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50 motion-safe:transition-transform motion-safe:active:scale-y-110"
      />
      <div
        aria-hidden="true"
        className="flex justify-between gap-2 text-xs tabular-nums text-muted-foreground"
      >
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  );
}
