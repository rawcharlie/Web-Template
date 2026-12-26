"use client";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { Poster } from "@/sections/portfolio/work-showcase";
export type SceneProps = { title: string; color?: string; chapters?: string[] };
export function ScrollScene({
  title,
  color = "#678bff",
  chapters = ["Discover", "Design", "Deliver"],
  kind,
}: SceneProps & {
  kind:
    | "zoom"
    | "horizontal"
    | "mask"
    | "timeline"
    | "parallax"
    | "curtain"
    | "rotation";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ container: ref });
  const zoom = useTransform(p, [0, 1], [1, 2.1]),
    rotate = useTransform(p, [0, 1], [-32, 0]),
    left = useTransform(p, [0, 1], ["0%", "-102%"]),
    right = useTransform(p, [0, 1], ["0%", "102%"]);
  const mask = useTransform(
    p,
    [0, 1],
    ["circle(16% at 50% 50%)", "circle(80% at 50% 50%)"],
  );
  const slide = useTransform(
    p,
    [0, 1],
    ["0%", -100 * (chapters.length - 1) + "%"],
  );
  const depth = useTransform(p, [0, 1], [50, -80]);
  return (
    <div
      ref={ref}
      tabIndex={0}
      role="region"
      aria-label={title}
      className="relative h-80 w-full overflow-y-auto rounded-2xl bg-[#101627] text-white"
    >
      <div style={{ height: reduced ? "100%" : "280%" }}>
        <div className="sticky top-0 isolate flex h-80 items-center justify-center overflow-hidden">
          {kind === "horizontal" ? (
            <motion.div
              className="flex w-full"
              style={{ x: reduced ? 0 : slide }}
            >
              {reduced ? (
                <strong className="m-auto">{chapters.join(" · ")}</strong>
              ) : (
                chapters.map((v, i) => (
                  <div
                    key={i}
                    className="relative grid h-80 w-full shrink-0 place-items-center"
                  >
                    <Poster index={i} />
                    <strong className="relative rounded-lg bg-black/70 p-4 text-3xl">
                      {v}
                    </strong>
                  </div>
                ))
              )}
            </motion.div>
          ) : kind === "timeline" ? (
            <div className="relative border-l border-white/30 px-7">
              <motion.span
                className="absolute inset-y-0 -left-0.5 w-1 origin-top"
                style={{ background: color, scaleY: reduced ? 1 : p }}
              />
              {chapters.map((v, i) => (
                <p className="py-4 text-2xl" key={i}>
                  0{i + 1} · {v}
                </p>
              ))}
            </div>
          ) : (
            <>
              <motion.div
                className="absolute inset-0 -z-10"
                style={
                  reduced
                    ? {}
                    : kind === "rotation"
                      ? { rotate, scale: 0.78 }
                      : kind === "mask"
                        ? { clipPath: mask }
                        : kind === "zoom"
                          ? { scale: zoom }
                          : kind === "parallax"
                            ? { y: depth, scale: 1.55 }
                            : {}
                }
              >
                <Poster
                  index={kind === "zoom" ? 1 : kind === "parallax" ? 2 : 0}
                />
              </motion.div>
              <strong className="rounded-xl bg-black/70 px-5 py-3 text-center text-2xl">
                {title}
              </strong>
              {kind === "curtain" &&
                !reduced &&
                [left, right].map((x, i) => (
                  <motion.div
                    className="absolute inset-y-0 w-1/2"
                    style={{
                      x,
                      left: i ? "50%" : 0,
                      background:
                        "linear-gradient(110deg," + color + ",#101729)",
                    }}
                    key={i}
                  />
                ))}
            </>
          )}
          {!reduced && (
            <span className="absolute bottom-3 left-4 rounded-full bg-black/65 px-3 py-1 text-xs">
              Scroll ↓
            </span>
          )}
          <motion.span
            className="absolute inset-x-0 top-0 h-1 origin-left"
            style={{ background: color, scaleX: p }}
          />
        </div>
      </div>
    </div>
  );
}
export function ScrollZoom(props: SceneProps) {
  return <ScrollScene kind="zoom" {...props} />;
}
