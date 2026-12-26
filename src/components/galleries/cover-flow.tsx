"use client";
import { useRef, useState } from "react";
import { Poster } from "@/sections/portfolio/work-showcase";
export type GalleryProps = {
  title: string;
  color?: string;
  items?: { label: string; image?: string }[];
};
export function ArtworkBrowser({
  title,
  color = "#608aff",
  items,
  kind,
}: GalleryProps & {
  kind: "flow" | "strip" | "lightbox" | "reel" | "fold" | "zoom";
}) {
  const list = items?.length
    ? items
    : [
        { label: "Solstice", image: "" },
        { label: "Fold", image: "" },
        { label: "Canopy", image: "" },
      ];
  const [at, set] = useState(0),
    [zoom, scale] = useState(1.5);
  const modal = useRef<HTMLDialogElement>(null);
  const active = at % list.length,
    step = (d: number) => set((active + d + list.length) % list.length);
  const art = (i: number) => (
    <span
      className="absolute inset-0 overflow-hidden rounded-xl"
      style={{
        backgroundImage: list[i].image
          ? "url(" + JSON.stringify(list[i].image) + ")"
          : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {!list[i].image && <Poster index={i} />}
    </span>
  );
  const pager = (
    <div className="flex items-center justify-between gap-2 py-2">
      <button
        aria-label="Previous artwork"
        className="size-10 rounded-full border"
        onClick={() => step(-1)}
      >
        ←
      </button>
      <span aria-live="polite">
        {active + 1} / {list.length} · {list[active].label}
      </span>
      <button
        aria-label="Next artwork"
        className="size-10 rounded-full border"
        onClick={() => step(1)}
      >
        →
      </button>
    </div>
  );
  return (
    <section
      className="w-full min-w-0 space-y-3 rounded-2xl bg-surface p-4 text-foreground"
      onKeyDown={(e) => {
        if (e.target instanceof HTMLInputElement) return;
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
      {kind === "lightbox" ? (
        <>
          <div className="grid grid-cols-3 gap-2">
            {list.map((item, i) => (
              <button
                key={i}
                aria-label={"Enlarge " + item.label}
                className="relative aspect-[3/4]"
                onClick={() => {
                  set(i);
                  modal.current?.showModal();
                }}
              >
                {art(i)}
              </button>
            ))}
          </div>
          <dialog
            ref={modal}
            aria-label={title}
            className="m-auto w-[92vw] max-w-2xl rounded-2xl bg-surface p-4 text-foreground backdrop:bg-black/70"
          >
            <button className="mb-3" onClick={() => modal.current?.close()}>
              Close ×
            </button>
            <div className="relative h-[55vh]">{art(active)}</div>
            {pager}
          </dialog>
        </>
      ) : kind === "strip" ? (
        <div className="flex h-60 gap-1">
          {list.map((item, i) => (
            <button
              key={i}
              aria-label={item.label}
              aria-pressed={active === i}
              onClick={() => set(i)}
              className="relative min-w-0 motion-safe:transition-all motion-safe:duration-500"
              style={{ flex: active === i ? 5 : 1 }}
            >
              {art(i)}
              {active === i && (
                <span className="absolute bottom-3 left-2 rounded-full bg-black/60 px-2 text-white">
                  {item.label}
                </span>
              )}
            </button>
          ))}
        </div>
      ) : (
        <>
          {kind === "zoom" ? (
            <>
              <div
                className="relative h-52 overflow-hidden rounded-xl"
                onPointerMove={(e) => {
                  const box = e.currentTarget;
                  const r = box.getBoundingClientRect();
                  box.style.setProperty(
                    "--focus",
                    ((e.clientX - r.x) / r.width) * 100 +
                      "% " +
                      ((e.clientY - r.y) / r.height) * 100 +
                      "%",
                  );
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    transform: "scale(" + zoom + ")",
                    transformOrigin: "var(--focus,center)",
                  }}
                >
                  {art(active)}
                </div>
              </div>
              <input
                aria-label="Zoom"
                type="range"
                className="w-full"
                min="1"
                max="4"
                step=".1"
                value={zoom}
                onChange={(e) => scale(+e.target.value)}
                style={{ accentColor: color }}
              />
            </>
          ) : kind === "reel" ? (
            <>
              <div className="relative h-48 overflow-hidden rounded-xl bg-black">
                {art(active)}
              </div>
              <div className="flex gap-1 border-y-4 border-dotted border-current py-1">
                {list.map((v, i) => (
                  <button
                    key={i}
                    aria-label={v.label}
                    onClick={() => set(i)}
                    className="relative h-12 flex-1"
                    style={{ opacity: i === active ? 1 : 0.4 }}
                  >
                    {art(i)}
                  </button>
                ))}
              </div>
              <input
                aria-label="Frame"
                className="w-full"
                type="range"
                min="0"
                max={list.length - 1}
                value={active}
                onChange={(e) => set(+e.target.value)}
                style={{ accentColor: color }}
              />
            </>
          ) : (
            <div
              className="relative h-60 overflow-hidden"
              style={{ perspective: 750 }}
            >
              {list.map((item, i) => {
                const d = i - active;
                return (
                  <button
                    key={i}
                    aria-label={item.label}
                    onClick={() => (i === active ? step(1) : set(i))}
                    className="absolute left-[20%] top-[11%] h-[78%] w-[60%] rounded-xl shadow-xl motion-safe:transition-transform motion-safe:duration-500"
                    style={{
                      zIndex: d === 0 ? 10 : 1,
                      transform:
                        kind === "fold"
                          ? "rotate(" +
                            d * 9 +
                            "deg) translateY(" +
                            Math.abs(d) * -6 +
                            "px)"
                          : "translateX(" +
                            d * 71 +
                            "%) rotateY(" +
                            d * -42 +
                            "deg) scale(" +
                            (d ? 0.78 : 1) +
                            ")",
                    }}
                  >
                    {art(i)}
                  </button>
                );
              })}
            </div>
          )}
          {pager}
        </>
      )}
    </section>
  );
}
export function CoverFlow(props: GalleryProps) {
  return <ArtworkBrowser kind="flow" {...props} />;
}
