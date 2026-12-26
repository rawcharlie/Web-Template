"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Moon,
  Sun,
  RotateCcw,
  Play,
  Plus,
  SlidersHorizontal,
  Code2,
  Package,
  Terminal,
} from "lucide-react";
import { CopyButton } from "@/components/showcase/copy-button";
import {
  ViewportToggle,
  getViewportFrameClass,
  type ViewportSize,
} from "@/components/showcase/viewport-toggle";
import { library, makeBlock, type Block } from "@/studio/model";
import { useWorkspace, current, change } from "@/studio/store";
import { example } from "@/studio/generate";
import {
  playgroundIds,
  textIds,
  isTextEffect,
  backgroundIds,
  isBackground,
  interactiveCardIds,
  isInteractiveCard,
  interactiveButtonIds,
  isInteractiveButton,
  effectIds,
  isEffect,
  galleryIds,
  isGallery,
  motionIds,
  isMotion,
  creativeNavIds,
  isCreativeNav,
  threeIds,
  isThree,
  ranges,
  type PlaygroundId,
  type RangeSpec,
} from "@/studio/playground";
import { Sample } from "./sample";

const options: Partial<Record<PlaygroundId, Record<string, string[]>>> = {
  "fade-in": { direction: ["up", "down", "left", "right", "none"] },
  "scroll-reveal-box": { direction: ["up", "down", "left", "right", "scale"] },
  "page-transition": { preset: ["slide-up", "fade", "curtain", "scale"] },
  button: {
    variant: [
      "primary",
      "secondary",
      "soft",
      "outline",
      "ghost",
      "success",
      "warning",
      "danger",
      "link",
    ],
    size: ["xs", "sm", "md", "lg", "xl"],
  },
  badge: {
    variant: [
      "default",
      "primary",
      "secondary",
      "success",
      "warning",
      "danger",
      "outline",
    ],
  },
  progress: {
    variant: ["primary", "success", "warning", "danger"],
    size: ["sm", "md", "lg"],
  },
};
const labels: Record<string, string> = {
  Text: "Text",
  "Text 2": "Second item",
  fontSize: "Font size",
  initialDelay: "Start delay",
  staggerDelay: "Item delay",
  value: "Value",
};
const input =
  "min-w-0 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm font-normal text-foreground focus-visible:outline-primary";
const tool =
  "inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg px-2.5 text-xs font-medium hover:bg-muted focus-visible:outline-primary";

function Setting({
  name,
  value,
  choices,
  range,
  set,
}: {
  name: string;
  value: string;
  choices?: string[];
  range?: RangeSpec;
  set: (s: string) => void;
}) {
  const title = labels[name] ?? name[0].toUpperCase() + name.slice(1);
  const [draft, type] = useState<string>();
  if (range) {
    const limits = { min: range.min, max: range.max, step: range.step };
    return (
      <div className="grid min-w-0 gap-2 text-sm font-medium">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor={"range-" + name}>{title}</label>
          <label className="flex items-center gap-1 font-mono text-xs text-muted-foreground">
            <input
              aria-label={title + " number"}
              type="number"
              {...limits}
              className="w-20 rounded-md border border-border bg-surface px-2 py-1 text-right text-foreground"
              value={draft ?? value}
              onChange={({ target }) => {
                type(target.value);
                if (target.value && target.validity.valid) set(target.value);
              }}
              onBlur={() => type(undefined)}
              onKeyDown={(e) => {
                if (e.key === "Enter") e.currentTarget.blur();
              }}
            />
            {range.unit}
          </label>
        </div>
        <input
          id={"range-" + name}
          type="range"
          {...limits}
          className="w-full accent-primary"
          value={value}
          onChange={(e) => set(e.target.value)}
        />
      </div>
    );
  }
  return (
    <label className="grid min-w-0 gap-2 text-sm font-medium">
      {title}
      {choices ? (
        <select
          className={input}
          value={value}
          onChange={(e) => set(e.target.value)}
        >
          {choices.map((choice) => (
            <option key={choice}>{choice}</option>
          ))}
        </select>
      ) : ["color", "base", "accent"].includes(name) ? (
        <span className="flex items-center gap-3 rounded-lg border border-border bg-surface px-2 py-1">
          <input
            aria-label={title}
            type="color"
            className="h-8 w-10 cursor-pointer"
            value={value}
            onChange={(e) => set(e.target.value)}
          />
          <span className="font-mono text-xs uppercase">{value}</span>
        </span>
      ) : (
        <input
          type="text"
          className={input}
          value={value}
          maxLength={name === "prefix" || name === "suffix" ? 10 : 120}
          onChange={(e) => set(e.target.value)}
        />
      )}
    </label>
  );
}

const emptySubscribe = () => () => {};

export function Playground({ id }: { id: PlaygroundId }) {
  const router = useRouter();
  const { w } = useWorkspace();
  const origin = useSyncExternalStore(
    emptySubscribe,
    () => window.location.origin,
    () => "",
  );
  const [placement, place] = useState("");
  const [edits, edit] = useState<Record<string, string>>({});
  const [added, save] = useState<{ uid: string; signature: string }>();
  const [replay, play] = useState(0);
  const [mode, theme] = useState<"light" | "dark">("dark");
  const [viewport, resize] = useState<ViewportSize>("desktop");
  const block: Block = {
    id,
    uid: "sample",
    anchor: "",
    hidden: false,
    space: 0,
    props:
      id === "animated-counter"
        ? { fontSize: "72", color: "#5085ff", ...edits }
        : edits,
  };
  const { fields, code } = example(block);
  const values = { ...fields, ...block.props };
  const signature = JSON.stringify([values, placement]);
  const project = w ? current(w) : undefined;
  const background = isBackground(id);
  const interactive = isInteractiveCard(id) || isInteractiveButton(id);
  const effect = isEffect(id);
  const gallery = isGallery(id);
  const motionItem = isMotion(id);
  const creativeNav = isCreativeNav(id);
  const threeItem = isThree(id);
  const sections =
    project?.blocks.filter(
      (b) => library[b.id].category === "sections" && !b.hidden,
    ) ?? [];
  const target = sections.find((b) => b.uid === placement);
  const inProject =
    added &&
    added.signature === signature &&
    project?.blocks.some((b) => b.uid === added.uid);
  const animated =
    background ||
    isTextEffect(id) ||
    interactive ||
    effect ||
    gallery ||
    motionItem ||
    creativeNav ||
    threeItem ||
    ["animated-counter", "fade-in", "stagger-list"].includes(id);
  function add() {
    if (!w || !project) return;
    if (isBackground(id) && target) {
      change(w, {
        blocks: project.blocks.map((b) =>
          b.uid === target.uid ? { ...b, backdrop: { id, props: values } } : b,
        ),
      });
      save({ uid: target.uid, signature });
      return;
    }
    const selected = { ...makeBlock(id), props: values };
    change(
      w,
      { blocks: [...project.blocks, selected] },
      { recent: [id, ...w.recent.filter((i) => i !== id)].slice(0, 12) },
    );
    save({ uid: selected.uid, signature });
  }
  return (
    <div className="min-w-0 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-semibold tracking-tight">Playground</h1>
        {inProject && added ? (
          <Link
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
            href={"/studio?block=" + added.uid}
          >
            Open in Studio ↗
          </Link>
        ) : (
          <button
            disabled={!w}
            onClick={add}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-50"
          >
            <Plus size={16} />
            {target ? "Apply to section" : "Add to project"}
          </button>
        )}
      </div>
      <nav
        aria-label="Playground components"
        className="flex flex-wrap gap-1.5"
      >
        <select
          aria-label="Text animation"
          className="max-w-full rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium"
          value={isTextEffect(id) ? id : ""}
          onChange={(e) =>
            router.push("/playground?item=" + e.target.value, { scroll: false })
          }
        >
          <option disabled value="">
            Text animations
          </option>
          {textIds.map((i) => (
            <option key={i} value={i}>
              {library[i].name}
            </option>
          ))}
        </select>
        <select
          aria-label="Animated background"
          className="max-w-full rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium"
          value={background ? id : ""}
          onChange={(e) =>
            router.push("/playground?item=" + e.target.value, { scroll: false })
          }
        >
          <option disabled value="">
            Backgrounds
          </option>
          {backgroundIds.map((i) => (
            <option key={i} value={i}>
              {library[i].name}
            </option>
          ))}
        </select>
        <select
          aria-label="Interactive card"
          className="max-w-full rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium"
          value={isInteractiveCard(id) ? id : ""}
          onChange={(e) =>
            router.push("/playground?item=" + e.target.value, { scroll: false })
          }
        >
          <option disabled value="">
            Interactive cards
          </option>
          {interactiveCardIds.map((i) => (
            <option key={i} value={i}>
              {library[i].name}
            </option>
          ))}
        </select>
        <select
          aria-label="Premium button"
          className="max-w-full rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium"
          value={isInteractiveButton(id) ? id : ""}
          onChange={(e) =>
            router.push("/playground?item=" + e.target.value, { scroll: false })
          }
        >
          <option disabled value="">
            Premium buttons
          </option>
          {interactiveButtonIds.map((i) => (
            <option key={i} value={i}>
              {library[i].name}
            </option>
          ))}
        </select>
        <select
          aria-label="Cursor effect"
          className="max-w-full rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium"
          value={effect ? id : ""}
          onChange={(e) =>
            router.push("/playground?item=" + e.target.value, { scroll: false })
          }
        >
          <option disabled value="">
            Cursor effects
          </option>
          {effectIds.map((i) => (
            <option key={i} value={i}>
              {library[i].name}
            </option>
          ))}
        </select>
        <select
          aria-label="Image & gallery"
          className="max-w-full rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium"
          value={gallery ? id : ""}
          onChange={(e) =>
            router.push("/playground?item=" + e.target.value, { scroll: false })
          }
        >
          <option disabled value="">
            Galleries &amp; FX
          </option>
          {galleryIds.map((i) => (
            <option key={i} value={i}>
              {library[i].name}
            </option>
          ))}
        </select>
        <select
          aria-label="Scroll & transitions"
          className="max-w-full rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium"
          value={motionItem ? id : ""}
          onChange={(e) =>
            router.push("/playground?item=" + e.target.value, { scroll: false })
          }
        >
          <option disabled value="">
            Scroll &amp; Motion
          </option>
          {motionIds.map((i) => (
            <option key={i} value={i}>
              {library[i].name}
            </option>
          ))}
        </select>
        <select
          aria-label="Creative navigation"
          className="max-w-full rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium"
          value={creativeNav ? id : ""}
          onChange={(e) =>
            router.push("/playground?item=" + e.target.value, { scroll: false })
          }
        >
          <option disabled value="">
            Creative Nav
          </option>
          {creativeNavIds.map((i) => (
            <option key={i} value={i}>
              {library[i].name}
            </option>
          ))}
        </select>
        <select
          aria-label="3D and WebGL"
          className="max-w-full rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium"
          value={threeItem ? id : ""}
          onChange={(e) =>
            router.push("/playground?item=" + e.target.value, { scroll: false })
          }
        >
          <option disabled value="">
            3D &amp; WebGL
          </option>
          {threeIds.map((i) => (
            <option key={i} value={i}>
              {library[i].name}
            </option>
          ))}
        </select>
        {playgroundIds
          .filter(
            (i) =>
              !isTextEffect(i) &&
              !isBackground(i) &&
              !isInteractiveCard(i) &&
              !isInteractiveButton(i) &&
              !isEffect(i) &&
              !isGallery(i) &&
              !isMotion(i) &&
              !isCreativeNav(i) &&
              !isThree(i),
          )
          .map((i) => (
            <Link
              key={i}
              scroll={false}
              href={"/playground?item=" + i}
              aria-current={i === id ? "page" : undefined}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted aria-[current=page]:bg-primary-muted aria-[current=page]:text-primary"
            >
              {library[i].name}
            </Link>
          ))}
      </nav>
      <div className="grid min-w-0 items-start gap-4 xl:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="min-w-0 space-y-4 xl:col-start-1 xl:row-start-1">
          <section className="overflow-hidden rounded-2xl border border-border bg-surface-elevated">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border p-3">
              <ViewportToggle value={viewport} onChange={resize} />
              <div className="flex gap-1">
                {animated && (
                  <button className={tool} onClick={() => play(replay + 1)}>
                    <Play size={14} />
                    Replay
                  </button>
                )}
                {!background && (
                  <button
                    className={tool}
                    aria-label={
                      "Switch preview to " +
                      (mode === "dark" ? "light" : "dark")
                    }
                    onClick={() => theme(mode === "dark" ? "light" : "dark")}
                  >
                    {mode === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                  </button>
                )}
              </div>
            </div>
            <div className="bg-muted">
              <div
                className={
                  getViewportFrameClass(viewport) +
                  " " +
                  mode +
                  (background
                    ? " relative overflow-hidden"
                    : " relative grid min-h-72 place-items-center overflow-hidden bg-background p-6 text-foreground sm:min-h-96")
                }
                style={{
                  backgroundImage:
                    "radial-gradient(var(--border-strong) 0.8px,transparent 0.9px)",
                  backgroundSize: "20px 20px",
                }}
              >
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse at center,var(--background) 10%,transparent 78%)",
                  }}
                />
                <div
                  key={animated ? replay + signature : id}
                  className={
                    "relative max-w-full min-w-0 wrap-anywhere " +
                    (id === "progress" ? "w-full max-w-sm" : effect || gallery || motionItem || creativeNav ? "w-full" : "")
                  }
                >
                  <Sample id={id} p={values} />
                </div>
              </div>
            </div>
          </section>
        </div>
        <section className="min-w-0 rounded-2xl border border-border bg-surface-elevated p-5 xl:col-start-2 xl:row-span-2">
          <div className="mb-5 flex items-center justify-between border-b border-border pb-3">
            <h2 className="inline-flex items-center gap-2 text-sm font-semibold">
              <SlidersHorizontal size={16} />
              Settings
            </h2>
            <button
              className={tool}
              onClick={() => {
                edit({});
                play(replay + 1);
              }}
            >
              <RotateCcw size={14} />
              Reset
            </button>
          </div>
          {(background ||
            isTextEffect(id) ||
            interactive ||
            effect ||
            gallery ||
            motionItem ||
            creativeNav ||
            threeItem) && (
            <p className="mb-4 text-sm text-muted-foreground">
              {library[id].description}
            </p>
          )}
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-1">
            {background && sections.length > 0 && (
              <label className="grid gap-2 text-sm font-medium">
                Placement
                <select
                  className={input}
                  value={target?.uid ?? ""}
                  onChange={(e) => place(e.target.value)}
                >
                  <option value="">New background block</option>
                  {sections.map((b, i) => (
                    <option key={b.uid} value={b.uid}>
                      {i + 1}. Behind {b.label || library[b.id].name}
                    </option>
                  ))}
                </select>
                {target?.backdrop && (
                  <span className="text-xs text-muted-foreground">
                    Replaces {library[target.backdrop.id].name} when applied.
                  </span>
                )}
              </label>
            )}
            {Object.keys(fields).map((k) => (
              <Setting
                key={k}
                name={k}
                value={values[k]}
                choices={
                  background && k === "pointer"
                    ? ["on", "off"]
                    : options[id]?.[k]
                }
                range={
                  k === "fontSize"
                    ? { min: 20, max: 120, step: 1, unit: "px" }
                    : ranges[id]?.[k]
                }
                set={(value) => edit({ ...edits, [k]: value })}
              />
            ))}
            {id === "button" && (
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={values.square !== "true"}
                  onChange={(e) =>
                    edit({ ...edits, square: String(!e.target.checked) })
                  }
                />
                Pill shape
              </label>
            )}
          </div>
        </section>
        <section className="min-w-0 overflow-hidden rounded-2xl border border-border bg-surface-elevated">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
            <h2 className="inline-flex items-center gap-2 text-sm font-semibold">
              <Code2 size={16} />
              React · TSX
            </h2>
            <CopyButton value={code} />
          </div>
          <pre className="overflow-auto whitespace-pre-wrap break-all bg-surface p-4 text-xs leading-6">
            <code>{code}</code>
          </pre>
          <div className="space-y-2 border-t border-border bg-surface-elevated px-4 py-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                <Terminal size={14} aria-hidden="true" />
                Install via CLI
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {library[id].dependencies.length > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                    <Package size={12} aria-hidden="true" />
                    {library[id].dependencies.join(", ")}
                  </span>
                )}
                <CopyButton
                  value={`npx shadcn@latest add ${origin}/r/${id}.json`}
                  label="Copy CLI"
                />
              </div>
            </div>
            <code className="block overflow-x-auto rounded-lg border border-border bg-surface px-3 py-2 font-mono text-[11px] text-muted-foreground">
              npx shadcn@latest add {origin}/r/{id}.json
            </code>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-4 py-3 text-xs text-muted-foreground">
            <span>
              Source: <code className="font-mono">{library[id].sourcePath}</code>
            </span>
            <Link
              className="font-medium text-primary hover:underline"
              href={
                (background
                  ? "/backgrounds?q="
                  : isTextEffect(id)
                    ? "/text-animations?q="
                    : interactive
                      ? "/interactive?q="
                      : effect
                        ? "/effects?q="
                        : gallery
                          ? "/galleries?q="
                          : motionItem
                            ? "/motion?q="
                            : creativeNav
                              ? "/navigation?q="
                              : threeItem
                                ? "/3d?q="
                                : "/components?q=") + encodeURIComponent(id)
              }
            >
              Source &amp; installation ↗
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
