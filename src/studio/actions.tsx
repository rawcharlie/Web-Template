"use client";
import { useState } from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import { useWorkspace, update, current, change } from "./store";
import { toggle, makeBlock, library } from "./model";
import { example } from "./generate";
import { CopyButton } from "@/components/showcase/copy-button";
export function CardActions({ id }: { id: string }) {
  const { w } = useWorkspace();
  const [added, setAdded] = useState("");
  if (!w) return null;
  const p = current(w);
  return (
    <>
      <button
        title="Favorite"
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
        className="text-xs font-semibold text-primary"
        onClick={() => {
          const b = makeBlock(id);
          change(
            w,
            { blocks: [...p.blocks, b] },
            { recent: [id, ...w.recent.filter((x) => x !== id)].slice(0, 12) },
          );
          setAdded(b.uid);
        }}
      >
        {p.blocks.some((b) => b.uid === added) ? "Added ✓" : "+ Add to project"}
      </button>
      <Link
        className="text-xs font-semibold underline"
        href={
          "/studio?" +
          (added && p.blocks.some((b) => b.uid === added)
            ? "block=" + added
            : "item=" + id)
        }
      >
        Customize
      </Link>
    </>
  );
}
export function Usage({ id }: { id: string }) {
  const e = example({
    id,
    uid: "sample",
    props: {},
    space: 0,
    hidden: false,
    anchor: "",
  });
  return (
    <div className="space-y-3 p-4 text-xs">
      <p>Next.js · Tailwind 4 · @/ → src/ · Review files before installing</p>
      <div className="flex flex-wrap items-center gap-2">
        <CopyButton value={e.imports} label="Copy imports" />
        <CopyButton value={e.code} label="Copy working example" />
        <Install id={id} />
        <Link href={"/studio?item=" + id + "&export=1"} className="underline">
          Customize & download ZIP
        </Link>
      </div>
      <pre className="overflow-auto">{e.code}</pre>
    </div>
  );
}
export function Install({ id }: { id: string }) {
  const cmd =
    "npx shadcn@latest add " +
    (typeof window === "undefined" ? "" : window.location.origin) +
    "/r/" +
    id +
    ".json";
  return (
    <>
      <CopyButton value={cmd + " --dry-run"} label="Copy dry run" />
      <CopyButton value={cmd} label="Copy install command" />
      <a
        href={"/r/" + id + ".json"}
        target="_blank"
        rel="noreferrer"
        className="underline"
      >
        Registry JSON
      </a>
    </>
  );
}
