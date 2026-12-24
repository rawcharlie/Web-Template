"use client";

import { useState } from "react";
import { Home, Compass, Layers, Sparkles, Terminal, Settings } from "lucide-react";
import { useReducedMotion } from "motion/react";

export interface MagneticDockItem {
  id: string;
  label: string;
  href?: string;
}

export interface MagneticDockProps {
  items?: MagneticDockItem[];
  className?: string;
}

const ICONS = [Home, Compass, Layers, Sparkles, Terminal, Settings];
const DEFAULT_ITEMS: MagneticDockItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "explore", label: "Explore", href: "#explore" },
  { id: "components", label: "Layers", href: "#layers" },
  { id: "effects", label: "Effects", href: "#effects" },
  { id: "cli", label: "CLI", href: "#cli" },
  { id: "settings", label: "Settings", href: "#settings" },
];

export function MagneticDock({
  items = DEFAULT_ITEMS,
  className = "",
}: MagneticDockProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <nav
      aria-label="Magnetic dock"
      onPointerLeave={() => setHovered(null)}
      className={`inline-flex items-end gap-2 rounded-2xl border border-border bg-surface-elevated/90 px-3 py-2.5 shadow-md backdrop-blur-md ${className}`}
    >
      {items.map((item, idx) => {
        const Icon = ICONS[idx % ICONS.length];
        const dist = hovered === null ? 99 : Math.abs(hovered - idx);
        const scale = reduceMotion
          ? 1
          : dist === 0
            ? 1.38
            : dist === 1
              ? 1.18
              : 1;
        return (
          <a
            key={item.id}
            href={item.href ?? "#"}
            onPointerEnter={() => setHovered(idx)}
            aria-label={item.label}
            title={item.label}
            className="group relative grid size-10 place-items-center rounded-xl border border-border bg-surface text-foreground transition-transform duration-150 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            style={{
              transform: `scale(${scale}) translateY(${dist === 0 && !reduceMotion ? -4 : 0}px)`,
              transformOrigin: "bottom center",
            }}
          >
            <Icon className="size-4" aria-hidden="true" />
          </a>
        );
      })}
    </nav>
  );
}
