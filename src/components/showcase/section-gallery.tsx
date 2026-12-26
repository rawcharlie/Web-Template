"use client";

import { VisiblePreview } from "./visible-preview";
import { useEffect, useRef, useState } from "react";
import { Maximize2, X } from "lucide-react";
import { sectionStyle } from "@/studio/model";
import { directions, type DirectionName } from "@/studio/directions";
import { CardActions } from "@/studio/actions";
import type { LibraryItemMetadata } from "@/types";
import { RegistryPreviewCard } from "./registry-preview-card";
import { renderRegistryPreview } from "./registry-preview-map";
import { sectionType } from "./section-filters";

// Render at desktop width so even narrow cards show the actual section layout.
function Miniature({
  id,
  direction,
}: {
  id: string;
  direction?: DirectionName;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = frame.current!,
      sample = content.current!;
    const observer = new ResizeObserver(() => {
      const scale = Math.min(
        box.clientWidth / sample.offsetWidth,
        box.clientHeight / Math.max(1, sample.offsetHeight),
      );
      sample.style.transform = "translate(-50%, -50%) scale(" + scale + ")";
    });
    observer.observe(box);
    observer.observe(sample);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={frame}
      inert
      aria-hidden="true"
      className="pointer-events-none absolute inset-2 overflow-hidden"
    >
      <div
        ref={content}
        data-variant={
          direction ? directions[direction].settings.style : undefined
        }
        className="absolute left-1/2 top-1/2 w-[1100px] scale-100"
        style={{ transform: "scale(0)" }}
      >
        {renderRegistryPreview(id)}
      </div>
    </div>
  );
}

export function SectionGallery({
  items,
  direction,
}: {
  items: LibraryItemMetadata[];
  direction?: DirectionName;
}) {
  const [selected, select] = useState<LibraryItemMetadata>();
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      {direction && (
        <>
          <style>{sectionStyle(direction)}</style>
          <p className="text-sm text-muted-foreground">
            {directions[direction].brief} Adding a section keeps the {direction}{" "}
            variant on that section only.
          </p>
        </>
      )}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,20rem),1fr))] gap-4">
        {items.map((item) => (
          <article
            key={item.id}
            aria-label={item.name}
            className="group min-w-0 overflow-hidden rounded-xl border border-border bg-surface-elevated transition-colors hover:border-primary/60"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-surface">
              <VisiblePreview miniature>
                <Miniature id={item.id} direction={direction} />
              </VisiblePreview>
              <button
                type="button"
                aria-label={"Preview " + item.name}
                aria-haspopup="dialog"
                onClick={() => {
                  select(item);
                  dialog.current?.showModal();
                }}
                className="absolute inset-0 flex items-end justify-end p-3 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
              >
                <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface-elevated px-2 py-1.5 text-xs font-medium shadow-sm transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
                  <Maximize2 size={13} /> Preview
                </span>
              </button>
            </div>
            <div className="flex items-center gap-2 border-t border-border px-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted-foreground">
                  {sectionType(item.id)}
                </p>
                <h2 className="text-sm font-semibold">{item.name}</h2>
              </div>
              <CardActions id={item.id} compact direction={direction} />
            </div>
          </article>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label={selected?.name}
        onClose={() => select(undefined)}
        className="m-auto max-h-[92dvh] w-[96vw] max-w-7xl rounded-xl bg-surface text-foreground backdrop:bg-black/60"
      >
        <div className="sticky top-0 z-50 flex justify-end bg-surface px-3 py-2">
          <button
            className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted"
            onClick={() => dialog.current?.close()}
          >
            <X size={16} /> Close
          </button>
        </div>
        {selected && (
          <RegistryPreviewCard
            key={selected.id}
            item={selected}
            direction={direction}
            preview={
              direction ? (
                <div
                  className="w-full"
                  data-variant={directions[direction].settings.style}
                >
                  {renderRegistryPreview(selected.id)}
                </div>
              ) : (
                renderRegistryPreview(selected.id)
              )
            }
          />
        )}
      </dialog>
    </>
  );
}
