"use client";
import { useState } from "react";
// Studio reads launch parameters on mount. Use document navigation so a cached editor cannot consume them early.
import { Star } from "lucide-react";
import { useWorkspace, update, current, change } from "./store";
import { directionQuery, type DirectionName } from "./directions";
import { toggle, sectionBlock, library } from "./model";
import { example } from "./generate";
import { CopyButton } from "@/components/showcase/copy-button";
export function CardActions({
  id,
  compact = false,
  direction,
}: {
  id: string;
  compact?: boolean;
  direction?: DirectionName;
}) {
  const { w } = useWorkspace();
  const [added, setAdded] = useState("");
  if (!w) return null;
  const p = current(w);
  return (
    <>
      <button
        title="Favorite"
        className={
          compact
            ? "grid size-9 place-items-center rounded-lg hover:bg-muted aria-pressed:text-primary"
            : undefined
        }
        aria-label={"Favorite " + library[id].name}
        aria-pressed={w.favorites.includes(id)}
        onClick={() => update({ ...w, favorites: toggle(w.favorites, id) })}
      >
        <Star
          size={16}
          fill={w.favorites.includes(id) ? "currentColor" : "none"}
        />
      </button>
      <button
        aria-label={
          compact ? "Add " + library[id].name + " to project" : undefined
        }
        className={
          compact
            ? "rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
            : "text-xs font-semibold text-primary"
        }
        onClick={() => {
          const b = sectionBlock(id, direction);
          change(
            w,
            { blocks: [...p.blocks, b] },
            { recent: [id, ...w.recent.filter((x) => x !== id)].slice(0, 12) },
          );
          setAdded(b.uid);
        }}
      >
        {p.blocks.some((b) => b.uid === added)
          ? "Added ✓"
          : compact
            ? "+ Add"
            : "+ Add to project"}
      </button>
      {!compact && (
        <a
          className="text-xs font-semibold underline"
          href={
            "/studio?" +
            (added && p.blocks.some((b) => b.uid === added)
              ? "block=" + added
              : "item=" + id + (direction ? "&style=" + direction : ""))
          }
        >
          Customize
        </a>
      )}
    </>
  );
}
export function Usage({
  id,
  direction,
}: {
  id: string;
  direction?: DirectionName;
}) {
  const e = example(
    {
      id,
      uid: "sample",
      props: {},
      space: 0,
      hidden: false,
      anchor: "",
    },
    undefined,
    false,
    direction,
  );
  return (
    <div className="space-y-3 p-4 text-xs">
      <p>Next.js · Tailwind 4 · @/ → src/ · Review files before installing</p>
      <div className="flex flex-wrap items-center gap-2">
        <CopyButton value={e.imports} label="Copy imports" />
        <CopyButton value={e.code} label="Copy working example" />
        <Install id={id} direction={direction} />
        <a
          href={
            "/studio?item=" +
            id +
            "&export=1" +
            (direction ? "&style=" + direction : "")
          }
          className="underline"
        >
          Customize & download ZIP
        </a>
      </div>
      <pre className="overflow-auto">{e.code}</pre>
    </div>
  );
}
export function Install({
  id,
  direction,
}: {
  id: string;
  direction?: DirectionName;
}) {
  const cmd =
    "npx shadcn@latest add " +
    (typeof window === "undefined" ? "" : window.location.origin) +
    "/r/" +
    id +
    ".json" +
    directionQuery(direction);
  return (
    <>
      <CopyButton value={cmd + " --dry-run"} label="Copy dry run" />
      <CopyButton value={cmd} label="Copy install command" />
      <a
        href={"/r/" + id + ".json" + directionQuery(direction)}
        target="_blank"
        rel="noreferrer"
        className="underline"
      >
        Registry JSON
      </a>
    </>
  );
}
