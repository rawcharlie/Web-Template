"use client";
import { useRef } from "react";
export type PointerProps = { title: string; color?: string };
export function PointerSurface({
  title,
  color = "#608aff",
  kind,
}: PointerProps & { kind: "spark" | "pixel" | "orbit" | "ripple" }) {
  const last = useRef(-1000);
  function paint(e: React.PointerEvent<HTMLDivElement>) {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left,
      y = e.clientY - rect.top;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (kind === "orbit") {
      el.style.setProperty("--cx", x + "px");
      el.style.setProperty("--cy", y + "px");
      return;
    }
    if (kind === "spark" && e.type !== "pointerdown") return;
    if (
      e.timeStamp - last.current < (kind === "ripple" ? 100 : 28) ||
      el.childElementCount > 60
    )
      return;
    last.current = e.timeStamp;
    const n = kind === "spark" ? 16 : kind === "ripple" ? 2 : 1;
    for (let i = 0; i < n; i++) {
      const dot = document.createElement("span"),
        a = (i * 2 * Math.PI) / n;
      const length = 45 + 25 * Math.sin(i * 5);
      const pixel = kind === "pixel",
        ripple = kind === "ripple";
      Object.assign(dot.style, {
        position: "absolute",
        pointerEvents: "none",
        left: (pixel ? Math.floor(x / 15) * 15 : x) + "px",
        top: (pixel ? Math.floor(y / 15) * 15 : y) + "px",
        width: pixel ? "14px" : "8px",
        height: pixel ? "14px" : "8px",
        background: ripple ? "transparent" : i % 2 ? "#fef4ee" : color,
        border: ripple ? "1px solid " + color : "none",
        borderRadius: pixel ? "2px" : "50%",
      });
      el.append(dot);
      const animation = dot.animate(
        [
          { opacity: 1, transform: "none" },
          {
            opacity: 0,
            transform: reduced
              ? "none"
              : pixel
                ? "scale(.2)"
                : ripple
                  ? "scale(" + (i ? 16 : 26) + ")"
                  : "translate(" +
                    length * Math.cos(a) +
                    "px," +
                    length * Math.sin(a) +
                    "px) scale(.2)",
          },
        ],
        { duration: reduced ? 150 : ripple ? 920 : 600, easing: "ease-out" },
      );
      animation.onfinish = animation.oncancel = () => dot.remove();
    }
  }
  return (
    <div
      onPointerMove={paint}
      onPointerDown={paint}
      className="relative isolate grid h-64 w-full min-w-0 select-none place-items-center overflow-hidden rounded-2xl bg-[#0b1020] text-center text-white"
      style={{
        backgroundImage: "radial-gradient(" + color + "38 1px,transparent 1px)",
        backgroundSize: "15px 15px",
      }}
    >
      <strong className="pointer-events-none px-4 text-2xl tracking-tight">
        {title}
      </strong>
      {kind === "orbit" && (
        <span
          aria-hidden
          className="pointer-events-none absolute size-20 -translate-1/2 motion-safe:animate-spin"
          style={{
            left: "var(--cx,50%)",
            top: "var(--cy,50%)",
            animationDuration: "3s",
          }}
        >
          {Array.from({ length: 10 }, (_, i) => (
            <span
              key={i}
              className="absolute left-1/2 top-1/2 rounded-full"
              style={{
                background: color,
                width: i + 3,
                height: i + 3,
                transform: "rotate(" + i * 36 + "deg) translateX(42px)",
              }}
            />
          ))}
        </span>
      )}
    </div>
  );
}
export function ClickSparks(props: PointerProps) {
  return <PointerSurface kind="spark" {...props} />;
}
