"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export interface PricingSwitchProps {
  plan?: string;
  monthly?: string;
  yearly?: string;
  currency?: string;
  onPeriodChange?: (period: "monthly" | "yearly") => void;
}

export function PricingSwitch({
  plan = "Pro plan",
  monthly = "24",
  yearly = "240",
  currency = "$",
  onPeriodChange,
}: PricingSwitchProps) {
  const [annual, setAnnual] = useState(false);
  const reduce = useReducedMotion();
  return (
    <section
      aria-label={plan}
      className="relative isolate mx-auto w-full max-w-sm overflow-hidden rounded-3xl border border-border bg-surface-elevated p-5 shadow-sm"
    >
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ x: annual ? "-45%" : "25%" }}
        transition={{ duration: reduce ? 0 : 0.55 }}
        className="pointer-events-none absolute -top-24 -z-10 h-52 w-full rounded-full bg-primary/15 blur-3xl"
      />
      <div
        className="relative isolate grid grid-cols-2 rounded-full border border-border bg-surface p-1"
        role="group"
        aria-label="Billing period"
      >
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ x: annual ? "100%" : "0%" }}
          transition={
            reduce
              ? { duration: 0 }
              : { type: "spring", stiffness: 360, damping: 31 }
          }
          className="absolute inset-y-1 left-1 -z-10 w-[calc(50%-4px)] rounded-full bg-primary shadow-sm"
        />
        {["Monthly", "Yearly"].map((name, i) => {
          const active = annual === (i === 1);
          return (
            <button
              key={name}
              type="button"
              aria-pressed={active}
              onClick={() => {
                if (!active) {
                  setAnnual(i === 1);
                  onPeriodChange?.(i === 1 ? "yearly" : "monthly");
                }
              }}
              className={
                "rounded-full py-2 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring " +
                (active
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground")
              }
            >
              {name}
            </button>
          );
        })}
      </div>
      <h3 className="mt-6 break-words text-sm font-semibold text-muted-foreground">
        {plan}
      </h3>
      <div
        className="mt-1 flex flex-wrap items-baseline gap-2 overflow-hidden"
        aria-live="polite"
        aria-atomic="true"
      >
        <motion.span
          key={String(annual)}
          initial={reduce ? false : { y: annual ? 18 : -18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: reduce ? 0 : 0.32, ease: "easeOut" }}
          className="break-all text-4xl font-semibold tracking-tight tabular-nums"
        >
          {currency}
          {annual ? yearly : monthly}
        </motion.span>
        <span className="text-sm text-muted-foreground">
          / {annual ? "year" : "month"}
        </span>
      </div>
    </section>
  );
}
