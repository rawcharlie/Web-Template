"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export interface FavoriteBurstProps {
  label?: string;
  defaultSaved?: boolean;
  onSavedChange?: (saved: boolean) => void;
}

export function FavoriteBurst({
  label = "Save to favorites",
  defaultSaved = false,
  onSavedChange,
}: FavoriteBurstProps) {
  const [saved, setSaved] = useState(defaultSaved);
  const [burst, setBurst] = useState(0);
  const reduce = useReducedMotion();
  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={() => {
        setSaved(!saved);
        if (!saved) setBurst(burst + 1);
        onSavedChange?.(!saved);
      }}
      className="group relative inline-flex max-w-full items-center gap-3 rounded-full border border-border bg-surface-elevated px-5 py-3 text-sm font-medium text-foreground shadow-sm hover:border-rose-400 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:border-rose-400 motion-safe:transition-colors"
    >
      <span
        className="relative grid size-6 shrink-0 place-items-center"
        aria-hidden="true"
      >
        {burst > 0 &&
          saved &&
          !reduce &&
          Array.from({ length: 10 }, (_, i) => {
            const angle = (i * Math.PI) / 5;
            const radius = i % 2 ? 28 : 38;
            return (
              <motion.span
                key={burst + "-" + i}
                className="pointer-events-none absolute size-1.5 rounded-full"
                style={{
                  backgroundColor: ["#fb7185", "#f59e0b", "#a78bfa"][i % 3],
                }}
                initial={{ opacity: 1, scale: 0.4 }}
                animate={{
                  opacity: [1, 1, 0],
                  scale: [0.4, 1, 0],
                  x: Math.cos(angle) * radius,
                  y: Math.sin(angle) * radius,
                }}
                transition={{ duration: 0.56, ease: "easeOut" }}
              />
            );
          })}
        <motion.span
          initial={false}
          animate={{ scale: saved && !reduce ? [1, 0.75, 1.35, 1] : 1 }}
          transition={{ duration: reduce ? 0 : 0.42 }}
        >
          <Heart
            size={22}
            className={
              saved
                ? "fill-rose-500 text-rose-500"
                : "text-muted-foreground group-hover:text-rose-500"
            }
          />
        </motion.span>
      </span>
      <span className="break-words">{label}</span>
    </button>
  );
}
