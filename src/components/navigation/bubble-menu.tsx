"use client";
import { useState } from "react";
export type MenuProps = {
  title: string;
  color?: string;
  links?: { label: string; href: string }[];
};
export function DestinationMenu({
  title,
  color = "#708dff",
  links = [],
  kind,
}: MenuProps & {
  kind: "bubble" | "stagger" | "command" | "rail" | "card" | "chapter";
}) {
  const [open, toggle] = useState(kind !== "command" && kind !== "stagger"),
    [q, find] = useState(""),
    [index, go] = useState(0);
  const rail = kind === "rail",
    bubble = kind === "bubble",
    cards = kind === "card";
  const current = links[index] ?? links[0];
  return (
    <nav
      aria-label={title}
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
      className="w-full max-w-full rounded-2xl border border-border bg-surface-elevated p-3 text-foreground"
    >
      {kind === "chapter" && current ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              aria-label="Previous chapter"
              onClick={() => go((index - 1 + links.length) % links.length)}
            >
              ←
            </button>
            <a className="text-center font-semibold" href={current.href}>
              {title} {index + 1} / {current.label} ↗
            </a>
            <button
              aria-label="Next chapter"
              onClick={() => go((index + 1) % links.length)}
            >
              →
            </button>
          </div>
          <div className="mt-3 h-1 rounded bg-muted">
            <div
              className="h-full rounded motion-safe:transition-all"
              style={{
                width: ((index + 1) / links.length) * 100 + "%",
                background: color,
              }}
            />
          </div>
        </>
      ) : (
        <>
          <button
            aria-expanded={open}
            onClick={() => toggle(!open)}
            className="flex w-full items-center justify-between gap-3 rounded-lg p-2 font-semibold"
          >
            {title}
            <span aria-hidden>{open ? "−" : "+"}</span>
          </button>
          {open && kind === "command" && (
            <input
              className="my-2 w-full rounded-lg border border-border bg-background p-3"
              type="search"
              placeholder="Find destination"
              aria-label="Find destination"
              value={q}
              onChange={(e) => find(e.target.value)}
            />
          )}
          {(open || rail) && (
            <div
              className={
                cards
                  ? "grid grid-cols-[repeat(auto-fit,minmax(8rem,1fr))] gap-2"
                  : bubble
                    ? "flex flex-wrap gap-2"
                    : "grid gap-1"
              }
            >
              {links
                .filter((l) => l.label.toLowerCase().includes(q.toLowerCase()))
                .map((l, i) => (
                  <a
                    key={i}
                    aria-label={l.label}
                    href={l.href}
                    onClick={() => go(i)}
                    className={
                      "group flex gap-3 p-3 font-medium hover:bg-muted motion-safe:transition-all motion-safe:hover:-translate-y-1 " +
                      (bubble
                        ? "rounded-full border motion-safe:animate-in motion-safe:zoom-in"
                        : cards
                          ? "min-h-28 flex-col justify-between rounded-xl"
                          : kind === "stagger"
                            ? "border-b border-border text-xl motion-safe:animate-in motion-safe:slide-in-from-left-6"
                            : "items-center rounded-lg")
                    }
                    style={{
                      borderColor: bubble ? color : undefined,
                      background: cards
                        ? color + "22"
                        : rail && index === i
                          ? color + "33"
                          : undefined,
                      animationDuration: ".4s",
                      animationDelay: i * 65 + "ms",
                      animationFillMode: "backwards",
                    }}
                  >
                    {kind !== "command" && (
                      <span className="font-mono text-sm" style={{ color }}>
                        {rail ? l.label.slice(0, 1) : "0" + (i + 1)}
                      </span>
                    )}
                    {(!rail || open) && <span>{l.label} ↗</span>}
                  </a>
                ))}
              {q &&
                !links.some((l) =>
                  l.label.toLowerCase().includes(q.toLowerCase()),
                ) && <p>No destinations found.</p>}
            </div>
          )}
        </>
      )}
    </nav>
  );
}
export function BubbleMenu(props: MenuProps) {
  return <DestinationMenu kind="bubble" {...props} />;
}
