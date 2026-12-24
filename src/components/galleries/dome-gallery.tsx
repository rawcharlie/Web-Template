"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useReducedMotion } from "motion/react";

export interface DomeCard {
  title: string;
  subtitle: string;
  color: string;
}

export interface DomeGalleryProps {
  cards?: DomeCard[];
  className?: string;
}

const DEFAULT_CARDS: DomeCard[] = [
  { title: "Nordic Mist", subtitle: "Atmospheric series", color: "#38bdf8" },
  { title: "Solar Flare", subtitle: "Kinetic light", color: "#f59e0b" },
  { title: "Prism Wave", subtitle: "Refraction study", color: "#a855f7" },
  { title: "Emerald Isle", subtitle: "Coastal texture", color: "#10b981" },
  { title: "Velvet Dusk", subtitle: "Color grading", color: "#f43f5e" },
];

export function DomeGallery({
  cards = DEFAULT_CARDS,
  className = "",
}: DomeGalleryProps) {
  const [active, setActive] = useState(2);
  const reduceMotion = useReducedMotion();
  const count = cards.length;
  if (!count) return null;

  const step = (delta: number) =>
    setActive((prev) => (prev + delta + count) % count);

  return (
    <div
      className={`flex w-full flex-col items-center gap-4 overflow-hidden py-4 ${className}`}
      role="region"
      aria-label="3D Dome Gallery"
    >
      <div
        className="relative flex h-60 w-full max-w-xl items-center justify-center"
        style={{ perspective: "1000px" }}
      >
        {cards.map((card, i) => {
          let offset = i - active;
          const half = Math.floor(count / 2);
          if (offset > half) offset -= count;
          if (offset < -half) offset += count;
          const abs = Math.abs(offset);
          const visible = abs <= 2;
          return (
            <button
              key={card.title}
              type="button"
              onClick={() => setActive(i)}
              aria-current={offset === 0 ? "true" : undefined}
              className="absolute flex h-48 w-40 flex-col justify-end overflow-hidden rounded-2xl border border-white/20 p-4 text-left text-white shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              style={{
                background: `linear-gradient(150deg, ${card.color}cc, #0b1020)`,
                opacity: visible ? 1 - abs * 0.25 : 0,
                pointerEvents: visible ? "auto" : "none",
                zIndex: 10 - abs,
                transition: reduceMotion
                  ? "none"
                  : "transform 0.45s cubic-bezier(0.22,1,0.36,1), opacity 0.35s ease",
                transform: `translateX(${offset * 112}px) translateZ(${-abs * 75}px) rotateY(${offset * -16}deg)`,
              }}
            >
              <span className="text-[11px] font-medium uppercase tracking-wider text-white/75">
                {card.subtitle}
              </span>
              <span className="mt-1 text-base font-semibold leading-tight">
                {card.title}
              </span>
            </button>
          );
        })}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous dome item"
          className="grid size-9 place-items-center rounded-full border border-border bg-surface-elevated text-foreground hover:bg-muted"
        >
          <ChevronLeft className="size-4" />
        </button>
        <span className="font-mono text-xs text-muted-foreground">
          {active + 1} / {count}
        </span>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next dome item"
          className="grid size-9 place-items-center rounded-full border border-border bg-surface-elevated text-foreground hover:bg-muted"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  );
}
