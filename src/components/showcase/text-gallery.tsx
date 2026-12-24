"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { RotateCcw, X, Code2 } from "lucide-react";
import type { LibraryItemMetadata } from "@/types";
import { CardActions } from "@/studio/actions";
import { RegistryPreviewCard } from "./registry-preview-card";
import { renderRegistryPreview } from "./registry-preview-map";

function Tile({ item, open }: { item: LibraryItemMetadata; open: () => void }) {
  const [run, replay] = useState(0);
  return (
    <article className="min-w-0 overflow-hidden rounded-2xl border border-border bg-surface-elevated hover:border-primary/50">
      <div className="flex items-center justify-between gap-2 px-4 pt-3">
        <h2 className="font-semibold">{item.name}</h2>
        <button
          type="button"
          className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
          aria-label={"Replay " + item.name}
          onClick={() => replay(run + 1)}
        >
          <RotateCcw size={15} />
        </button>
      </div>
      <div
        key={run}
        className={
          item.category === "backgrounds"
            ? "mt-2 overflow-hidden"
            : "grid min-h-56 place-items-center overflow-hidden px-5 py-2 text-center"
        }
      >
        {renderRegistryPreview(item.id)}
      </div>
      <div className="flex items-center gap-2 border-t border-border p-3">
        <Link
          className="mr-auto rounded-lg px-2 py-2 text-sm font-semibold text-primary hover:bg-primary-muted"
          href={"/playground?item=" + item.id}
          aria-label={"Customize " + item.name}
        >
          Customize ↗
        </Link>
        <button
          type="button"
          aria-label={"Code for " + item.name}
          title="View code"
          className="rounded-lg p-2 hover:bg-muted"
          onClick={open}
        >
          <Code2 size={17} />
        </button>
        <CardActions id={item.id} compact />
      </div>
    </article>
  );
}

export function EffectGallery({
  items,
  sourceMap,
}: {
  items: LibraryItemMetadata[];
  sourceMap: Record<string, string>;
}) {
  const [active, set] = useState<LibraryItemMetadata>();
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,19rem),1fr))] gap-4">
        {items.map((item) => (
          <Tile
            key={item.id}
            item={item}
            open={() => {
              set(item);
              dialog.current?.showModal();
            }}
          />
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label={active?.name}
        onClose={() => set(undefined)}
        className="m-auto max-h-[90dvh] w-[96vw] max-w-5xl rounded-xl bg-surface text-foreground backdrop:bg-black/60"
      >
        <div className="sticky top-0 z-10 flex justify-end bg-surface p-2">
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-muted"
            onClick={() => dialog.current?.close()}
          >
            <X size={16} />
            Close
          </button>
        </div>
        {active && (
          <RegistryPreviewCard
            initialTab="code"
            item={active}
            sourceCode={sourceMap[active.id]}
            preview={renderRegistryPreview(active.id)}
          />
        )}
      </dialog>
    </>
  );
}
