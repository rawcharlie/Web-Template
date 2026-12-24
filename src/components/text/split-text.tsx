"use client";
import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";

export type TextProps = {
  text: string;
  color?: string;
  fontSize?: number;
  duration?: number;
  className?: string;
};
type Effect = (
  root: HTMLSpanElement,
  parts: HTMLElement[],
  ms: number,
  text: string,
) => void | (() => void);
type Mode = "letters" | "words" | "line" | "phrases";
export function letters(text: string) {
  return typeof Intl.Segmenter === "function"
    ? Array.from(
        new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(
          text,
        ),
        (x) => x.segment,
      )
    : Array.from(text);
}

export function TextStage({
  text,
  color = "currentColor",
  fontSize = 52,
  duration = 1,
  className,
  mode = "letters",
  effect,
}: TextProps & { mode?: Mode; effect: Effect }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref);
  const reduced = useReducedMotion();
  const words =
    mode === "phrases"
      ? text
          .split("|")
          .map((s) => s.trim())
          .filter(Boolean)
      : mode === "line"
        ? [text]
        : text.split(/(\s+)/u);
  useEffect(() => {
    const root = ref.current;
    if (!root || !visible || reduced || !text.trim()) return;
    const parts = Array.from(
      root.querySelectorAll<HTMLElement>("[data-piece]"),
    );
    if (!parts.length) return;
    const original = root.style.cssText;
    const styles = parts.map((p) => p.style.cssText);
    const dispose = effect(root, parts, Math.max(100, duration * 1000), text);
    return () => {
      dispose?.();
      root.getAnimations({ subtree: true }).forEach((a) => a.cancel());
      root.style.cssText = original;
      parts.forEach((p, i) => {
        p.style.cssText = styles[i];
      });
    };
  }, [visible, reduced, text, duration, effect, color, fontSize]);
  return (
    <span
      className={className}
      style={{
        display: "inline-block",
        maxWidth: "100%",
        lineHeight: 1.2,
        fontWeight: 700,
        letterSpacing: "-.04em",
        fontSize,
        color,
        overflowWrap: "anywhere",
        verticalAlign: "middle",
      }}
    >
      <span className="sr-only">
        {mode === "phrases" ? words.join(", ") : text}
      </span>
      <span
        key={text}
        ref={ref}
        aria-hidden="true"
        style={{
          display: mode === "phrases" ? "inline-grid" : "inline-block",
          position: "relative",
          maxWidth: "100%",
          whiteSpace: "pre-wrap",
        }}
      >
        {words.map((w, i) =>
          !w.trim() ? (
            w
          ) : mode === "letters" ? (
            <span key={i} style={{ display: "inline-block", maxWidth: "100%" }}>
              {letters(w).map((glyph, j) => (
                <span key={j} data-piece="" style={{ display: "inline-block" }}>
                  {glyph}
                </span>
              ))}
            </span>
          ) : (
            <span
              key={i}
              data-piece=""
              style={{
                display: "inline-block",
                maxWidth: "100%",
                gridArea: "1/1",
                opacity: mode === "phrases" && i ? 0 : 1,
              }}
            >
              {w}
            </span>
          ),
        )}
      </span>
    </span>
  );
}

const split: Effect = (_, parts, ms) => {
  parts.forEach((p, i) =>
    p.animate(
      [
        { opacity: 0, transform: "translateY(.75em) rotate(8deg)" },
        { opacity: 1, transform: "none" },
      ],
      {
        duration: ms * 0.55,
        delay: (ms * 0.45 * i) / parts.length,
        fill: "backwards",
        easing: "cubic-bezier(.15,.9,.32,1.25)",
      },
    ),
  );
};
export function SplitText(props: TextProps) {
  return <TextStage {...props} effect={split} />;
}
export type { Effect };
