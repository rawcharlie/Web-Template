"use client";

import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";

export interface AnimatedHamburgerProps
  extends Omit<ComponentPropsWithRef<"button">, "children"> {
  open: boolean;
  tone?: "default" | "light";
}

export function AnimatedHamburger({
  open,
  tone = "default",
  className,
  "aria-label": ariaLabel,
  type = "button",
  ...props
}: AnimatedHamburgerProps) {
  const barColor = tone === "light" ? "bg-white" : "bg-current";

  return (
    <button
      type={type}
      aria-expanded={open}
      aria-label={ariaLabel ?? (open ? "Close navigation menu" : "Open navigation menu")}
      className={cn(
        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        tone === "light"
          ? "border-white/30 bg-white/10 text-white hover:bg-white/20"
          : "border-border bg-surface text-foreground hover:bg-muted",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="relative flex h-4 w-5 flex-col items-center justify-center"
      >
        <span
          className={cn(
            "block h-0.5 w-5 rounded-full transition-transform duration-200 motion-reduce:transition-none",
            barColor,
            open ? "translate-y-[1px] rotate-45" : "-translate-y-1.5"
          )}
        />
        <span
          className={cn(
            "block h-0.5 w-5 rounded-full transition-opacity duration-150 motion-reduce:transition-none",
            barColor,
            open ? "opacity-0" : "opacity-100"
          )}
        />
        <span
          className={cn(
            "block h-0.5 w-5 rounded-full transition-transform duration-200 motion-reduce:transition-none",
            barColor,
            open ? "-translate-y-[3px] -rotate-45" : "translate-y-1.5"
          )}
        />
      </span>
    </button>
  );
}
