"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  House,
  Compass,
  Heart,
  User,
  Mail,
  ShoppingBag,
  Settings,
  Calendar,
  Link2,
} from "lucide-react";

const icons = {
  home: House,
  discover: Compass,
  saved: Heart,
  profile: User,
  contact: Mail,
  shop: ShoppingBag,
  settings: Settings,
  schedule: Calendar,
};

export interface FloatingDockProps {
  links: { label: string; href: string; icon: string }[];
  currentHref?: string;
  label?: string;
}

export function FloatingDock({
  links,
  currentHref,
  label = "Quick links",
}: FloatingDockProps) {
  const [selected, select] = useState(links[0]?.href);
  const reduce = useReducedMotion();
  return (
    <nav
      aria-label={label}
      className="mx-auto flex w-fit max-w-full flex-wrap items-center justify-center gap-1 rounded-[2rem] border border-white/15 bg-slate-950 p-2 text-white shadow-xl shadow-slate-950/15"
    >
      {links.map(({ href, label, icon }) => {
        const Icon = Object.hasOwn(icons, icon)
          ? icons[icon as keyof typeof icons]
          : Link2;
        const active = href === (currentHref ?? selected);
        return (
          <motion.a
            key={href}
            href={href}
            title={label}
            aria-label={label}
            aria-current={active ? "location" : undefined}
            onClick={() => select(href)}
            whileHover={reduce ? undefined : { y: -3 }}
            whileTap={reduce ? undefined : { scale: 0.94 }}
            className={
              "flex min-h-11 min-w-11 max-w-full items-center justify-center rounded-full px-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 motion-safe:transition-colors " +
              (active
                ? "bg-cyan-200 text-slate-950"
                : "text-slate-300 hover:bg-white/10 hover:text-white")
            }
          >
            <Icon aria-hidden="true" size={20} className="shrink-0" />
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{ width: active ? "auto" : 0, opacity: active ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 0.25, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <span className="block truncate pl-2 text-sm font-semibold">
                {label}
              </span>
            </motion.span>
          </motion.a>
        );
      })}
    </nav>
  );
}
