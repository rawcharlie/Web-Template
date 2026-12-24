"use client";

import { useState } from "react";
import { Compass, Layers, Palette, Plus, Sparkles } from "lucide-react";
import { useReducedMotion } from "motion/react";

export interface RadialMenuProps {
  className?: string;
}

const ACTIONS = [
  { label: "Components", Icon: Layers },
  { label: "Effects", Icon: Sparkles },
  { label: "Themes", Icon: Palette },
  { label: "Explore", Icon: Compass },
];

export function RadialMenu({ className = "" }: RadialMenuProps) {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string>("");
  const reduceMotion = useReducedMotion();

  return (
    <div
      className={`relative grid min-h-48 w-full place-items-center ${className}`}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="relative grid size-14 place-items-center">
        {ACTIONS.map((action, idx) => {
          const angle = ((-150 + idx * 40) * Math.PI) / 180;
          const radius = open ? 76 : 0;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          const Icon = action.Icon;
          return (
            <button
              key={action.label}
              type="button"
              tabIndex={open ? 0 : -1}
              aria-label={action.label}
              title={action.label}
              onClick={() => {
                setPicked(action.label);
                setOpen(false);
              }}
              className="absolute grid size-10 place-items-center rounded-full border border-border bg-surface-elevated text-foreground shadow-md hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              style={{
                transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${open ? 1 : 0.4})`,
                opacity: open ? 1 : 0,
                pointerEvents: open ? "auto" : "none",
                transition: reduceMotion
                  ? "none"
                  : `all 0.3s cubic-bezier(0.22,1,0.36,1) ${idx * 30}ms`,
              }}
            >
              <Icon className="size-4" aria-hidden="true" />
            </button>
          );
        })}
        <button
          type="button"
          aria-expanded={open}
          aria-label="Toggle radial menu"
          onClick={() => setOpen((prev) => !prev)}
          className="relative z-10 grid size-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          style={{
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
          }}
        >
          <Plus className="size-5" aria-hidden="true" />
        </button>
      </div>
      {picked && (
        <p className="mt-2 text-xs text-muted-foreground">
          Selected: <span className="font-medium text-foreground">{picked}</span>
        </p>
      )}
    </div>
  );
}
