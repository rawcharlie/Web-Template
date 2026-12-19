"use client";

import { Monitor, Smartphone, Tablet } from "lucide-react";
import { cn } from "@/lib/utils";

export type ViewportSize = "desktop" | "tablet" | "mobile";

export interface ViewportOption {
  value: ViewportSize;
  label: string;
  widthLabel: string;
  widthPx?: number;
  icon: typeof Monitor;
}

export const VIEWPORT_OPTIONS: ViewportOption[] = [
  { value: "desktop", label: "Desktop", widthLabel: "100%", icon: Monitor },
  {
    value: "tablet",
    label: "Tablet",
    widthLabel: "768px",
    widthPx: 768,
    icon: Tablet,
  },
  {
    value: "mobile",
    label: "Mobile",
    widthLabel: "390px",
    widthPx: 390,
    icon: Smartphone,
  },
];

export function getViewportFrameClass(viewport: ViewportSize): string {
  switch (viewport) {
    case "mobile":
      return "mx-auto w-full max-w-[390px] rounded-xl border border-border-strong shadow-md";
    case "tablet":
      return "mx-auto w-full max-w-[768px] rounded-xl border border-border-strong shadow-md";
    case "desktop":
    default:
      return "w-full";
  }
}

export function getViewportIframeWidth(viewport: ViewportSize): string {
  switch (viewport) {
    case "mobile":
      return "390px";
    case "tablet":
      return "768px";
    case "desktop":
    default:
      return "100%";
  }
}

interface ViewportToggleProps {
  value: ViewportSize;
  onChange: (value: ViewportSize) => void;
  className?: string;
}

export function ViewportToggle({
  value,
  onChange,
  className,
}: ViewportToggleProps) {
  return (
    <div
      role="group"
      aria-label="Preview viewport width"
      className={cn(
        "inline-flex items-center rounded-lg border border-border bg-muted p-0.5",
        className
      )}
    >
      {VIEWPORT_OPTIONS.map(({ value: optionValue, label, widthLabel, icon: Icon }) => {
        const active = value === optionValue;
        return (
          <button
            key={optionValue}
            type="button"
            aria-label={`${label} preview (${widthLabel})`}
            aria-pressed={active}
            title={`${label} (${widthLabel})`}
            onClick={() => onChange(optionValue)}
            className={cn(
              "inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              active
                ? "bg-surface-elevated text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
