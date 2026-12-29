"use client";
import { REGISTRY_ITEMS } from "@/registry";
import { BlockCard } from "./block-card";
import { groupBlocks, familyName } from "./families";
import { Commands } from "./commands";
import { ViewportSettings } from "./viewport-settings";
import { Hand, Ruler, Columns2, Rows2, Expand, Shrink } from "lucide-react";
import { Divider, useWorkbench } from "./workbench";
import {
  Moon,
  Sun,
  Undo2,
  Redo2,
  MousePointer2,
  LockKeyhole,
  UnlockKeyhole,
  Command,
} from "lucide-react";
import { pattern, patterns } from "./patterns";
import { kits } from "./model";
import { Review } from "./review";
import {
  ElementPanel,
  Health,
  Details,
  ImportBlock,
  AiDesignSkills,
} from "./tools";
import type { Picked, Audit } from "./effects";
import { useMemo, useEffect, useState, useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  Layers,
  PanelsTopLeft,
  Plus,
  Monitor,
  Tablet,
  Smartphone,
  ChevronUp,
  ChevronDown,
  Eye,
  EyeOff,
  Copy,
  Trash2,
  GripVertical,
  Download,
  X,
  Palette,
  FolderOpen,
  Code2,
  SlidersHorizontal,
  Bookmark,
} from "lucide-react";
import { CopyButton } from "@/components/showcase/copy-button";
import {
  Projects,
  Brand,
  Connections,
  Delivery,
  ClientTools,
  saveFile,
} from "./panels";
import {
  priorData,
  personal,
  uniqueAnchors,
  assertClean,
  keyOf,
} from "./identity";
import { portable, linkField, safeLink } from "./generate";
import {
  travel,
  canTravel,
  useWorkspace,
  SaveWarning,
  current,
  update,
  change,
} from "./store";
import {
  makeBlock,
  sectionBlock,
  theme,
  library,
  toggle,
  type Block,
  type Project,
  type SitePage,
  type Workspace,
} from "./model";
import { example, registryItem, archive, gather, type Files } from "./generate";
import { createZipBlob } from "@/lib/zip";
import { Preview } from "./preview";
import { reorder, slot, updateText, type DragItem, type Edge } from "./arrange";
import type { CanvasActions } from "./canvas-tools";
import "@/app/studio/studio.css";
import { FolderSyncButton } from "./folder-sync-button";
import { backgroundIds, isBackground, supportsPlayground } from "./playground";
import { PageManager } from "./page-manager";
import type { Playback } from "./motion-plan";
import { suggestions } from "./recommendations";
import { Timeline } from "./timeline";
import { readDirection, directionNames, directions } from "./directions";
import {
  SectionFilters,
  sectionType,
} from "@/components/showcase/section-filters";
import { sitePages, openPage } from "./pages";
const Editor = dynamic(() => import("./editor"), {
  ssr: false,
  loading: () => <p>Loading editor…</p>,
});
type Input = { files: Files; css: string };
export function Studio(props: Input) {
  const { w, message } = useWorkspace();
  const [dark, setDark] = useState(false);
  return (
    <div className="wc wc-studio" data-theme={dark ? "dark" : "light"}>
      {w ? (
        <Desk
          key={current(w).uid}
          {...props}
          w={w}
          status={message || ""}
          dark={dark}
          toggleTheme={() => setDark(!dark)}
        />
      ) : (
        <p>{message || "Opening studio…"}</p>
      )}
    </div>
  );
}
function Desk({
  w,
  files,
  css,
  status,
  dark,
  toggleTheme,
}: Input & {
  w: Workspace;
  status: string;
  dark: boolean;
  toggleTheme: () => void;
}) {
  const layout = useWorkbench();
  const p = current(w);
  const [drag, start] = useState<DragItem>();
  const [insertion, setInsertion] = useState<Edge>();
  const [findBlock, find] = useState("");
  const [connected, setConnected] = useState(false);
  const [localPreview, setLocalPreview] = useState(false);
  const [previewRevision, reloadLocal] = useState(0);
  const [pan, setPan] = useState(false);
  const [stacked, stack] = useState(false);
  const [focusCode, focus] = useState(false);
  const [inspect, setInspect] = useState(false),
    [picked, pick] = useState<Picked>(),
    [audit, report] = useState<Audit>(),
    [zoom, scale] = useState(100);
  const choices: Record<string, string[]> = {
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
    size: ["xs", "sm", "md", "lg", "xl", "icon-sm", "icon", "icon-lg"],
  };
  const [playback, sendPlayback] = useState<Playback>();
  const [link, setLink] = useState<{
    uid: string;
    field: string;
    label: string;
    href: string;
    picked?: Picked;
  }>();
  const [modal, show] = useState(() => {
      const panel = new URLSearchParams(location.search).get("panel");
      return panel === "brand" || panel === "projects" ? panel : "";
    }),
    [selected, select] = useState(
      () =>
        new URLSearchParams(location.search).get("block") ||
        p.blocks[0]?.uid ||
        "",
    ),
    [code, setCode] = useState(false),
    [width, resize] = useState(0),
    [solo, setSolo] = useState(false),
    [filter, category] = useState("All"),
    [q, search] = useState(""),
    [notice, say] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const [draft, stage] = useState<Block | undefined>(() => {
    const params = new URLSearchParams(location.search);
    const item = params.get("item");
    return item && Object.hasOwn(library, item)
      ? sectionBlock(item, readDirection(params.get("style")))
      : undefined;
  });
  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const item = query.get("item"),
      uid = query.get("block");
    if (item || uid || query.has("panel"))
      window.history.replaceState(null, "", "/studio");
  }, []);
  useEffect(() => {
    if (modal) {
      dialog.current?.showModal();
      if (modal === "commands") dialog.current?.querySelector("input")?.focus();
    } else dialog.current?.close();
  }, [modal]);
  useEffect(() => {
    if (!notice) return;
    const id = setTimeout(() => say(""), 3000);
    return () => clearTimeout(id);
  }, [notice]);
  const close = () => {
    setLink(undefined);
    show("");
    setInsertion(undefined);
  };
  const b = draft || p.blocks.find((x) => x.uid === selected) || p.blocks[0];
  const index = p.blocks.indexOf(b);
  const eg = b && example(b, p);
  const patch = (x: Partial<Project>) => change(w, x);
  function connectPage(href: string, page?: SitePage) {
    if (!link || !safeLink(href)) return;
    const updateLink = (block: Block) => {
      if (block.uid !== link.uid || block.locked) return block;
      if (!link.field && link.picked) {
        const path = link.picked.path;
        return {
          ...block,
          elements: {
            ...block.elements,
            [path]: { ...block.elements?.[path], href },
          },
        };
      }
      return { ...block, props: { ...block.props, [link.field]: href } };
    };
    if (draft) stage(updateLink(draft));
    if (!draft || page)
      patch({
        blocks: p.blocks.map(updateLink),
        ...(page ? { otherPages: [...(p.otherPages ?? []), page] } : {}),
      });
    close();
    say("Linked to " + href);
  }
  function switchPage(next: Partial<Project>) {
    patch(next);
    choose(next.blocks?.[0]?.uid ?? "");
    setSolo(false);
    close();
  }
  function edit(x: Partial<Block>) {
    if (b.locked && x.locked === undefined) return;
    if (draft) stage({ ...draft, ...x });
    else patch({ blocks: p.blocks.map((v) => (v === b ? { ...v, ...x } : v)) });
  }
  function choose(uid: string) {
    focus(false);
    layout.setProperties(true);
    pick(undefined);
    stage(undefined);
    select(uid);
    setCode(false);
  }
  function insert(blocks: Block[], overrides: Files = {}, edge = insertion) {
    const added = uniqueAnchors(
      blocks.map((x) => ({ ...x, uid: crypto.randomUUID() })),
      p.blocks.map((x) => x.anchor),
    );
    if (!added.length) return;
    const next = [...p.blocks];
    const at = edge
      ? slot(p.blocks, edge)
      : index < 0
        ? p.blocks.length
        : index + 1;
    if (at < 0) return;
    next.splice(at, 0, ...added);
    if (
      Object.keys(overrides).some(
        (k) => p.overrides[k] && p.overrides[k] !== overrides[k],
      ) &&
      !confirm("Replace conflicting project source overrides?")
    )
      return;
    change(
      w,
      { blocks: next, overrides: { ...p.overrides, ...overrides } },
      {
        recent: [...new Set([...added.map((x) => x.id), ...w.recent])].slice(
          0,
          12,
        ),
      },
    );
    choose(added[0].uid);
    close();
    say("Added to " + p.name);
  }
  function move(i: number, j: number) {
    if (i < 0 || j < 0 || j >= p.blocks.length || i >= p.blocks.length) return;
    const blocks = reorder(p.blocks, p.blocks[i].uid, {
      uid: p.blocks[j].uid,
      after: j > i,
    });
    if (blocks !== p.blocks) patch({ blocks });
  }
  const canvasTools: CanvasActions = {
    selection:
      picked && !b?.locked ? { uid: picked.uid, path: picked.path } : undefined,
    resize({ uid, path }, size) {
      if (!b || b.locked || uid !== b.uid || path !== picked?.path) return;
      edit({
        elements: { ...b.elements, [path]: { ...b.elements?.[path], ...size } },
      });
    },
    drag,
    start,
    selected: b?.uid,
    drop(edge) {
      if (!drag) return;
      if (drag.source === "library") insert([makeBlock(drag.id)], {}, edge);
      else {
        const blocks = reorder(p.blocks, drag.id, edge);
        if (blocks !== p.blocks) {
          patch({ blocks });
          choose(drag.id);
        }
      }
    },
    add(edge) {
      setInsertion(edge);
      search("");
      category("All");
      show("library");
    },
    action(uid, command) {
      const i = p.blocks.findIndex((x) => x.uid === uid),
        block = p.blocks[i];
      if (!block) return;
      if (command === "select") return choose(uid);
      if (command === "lock") {
        patch({
          blocks: p.blocks.map((x) =>
            x === block ? { ...x, locked: !x.locked } : x,
          ),
        });
        return choose(uid);
      }
      if (block.locked) return;
      if (command === "copy") return insert([block], {}, { uid, after: true });
      if (command === "up" || command === "down")
        return move(i, i + (command === "up" ? -1 : 1));
      const blocks =
        command === "hide"
          ? p.blocks.map((x) => (x === block ? { ...x, hidden: true } : x))
          : p.blocks.filter((x) => x !== block);
      patch({ blocks });
      choose(blocks[i]?.uid || blocks[i - 1]?.uid || "");
    },
    text(uid, path, value) {
      const blocks = updateText(p.blocks, uid, path, value);
      if (blocks !== p.blocks) {
        patch({ blocks });
        pick(undefined);
      }
    },
  };
  function collect(blocks: Block[]) {
    const name = prompt(
      "Save a reusable copy. Remove client details before sharing.",
      blocks.length === 1 ? library[blocks[0].id].name : p.name,
    );
    if (!name?.trim()) return;
    try {
      const deps = gather(
        { ...files, ...p.overrides },
        blocks.map((b) => portable(p, b)),
      );
      const overrides = Object.fromEntries(
        Object.entries(p.overrides).filter(([k]) => k in deps),
      );
      update({
        ...w,
        collections: [
          {
            name,
            blocks: blocks.map((b) => ({
              ...b,
              origins: [
                ...new Set([
                  ...(b.origins ?? []),
                  ...personal(p).filter((v) =>
                    JSON.stringify([b, overrides]).includes(v),
                  ),
                ]),
              ],
            })),
            overrides,
          },
          ...w.collections,
        ],
      });
      say("Saved to collections");
    } catch (e) {
      say(String(e));
    }
  }
  function download() {
    try {
      saveFile(
        keyOf(b) + ".zip",
        createZipBlob(
          archive(
            { ...p, blocks: [{ ...b, hidden: false }] },
            files,
            css,
            true,
          ),
        ),
      );
    } catch (e) {
      say(String(e));
    }
  }
  const saved = w.collections.filter((c) =>
    c.name.toLowerCase().includes(q.trim().toLowerCase()),
  );
  const [sectionFilter, setSectionFilter] = useState("All");
  const { style: recommendedStyle, picks: suggested } = suggestions(p, b);
  const mobileWidth = Math.min(390, (p.breakpoint ?? 640) - 1);
  const results = (
    filter === "Recent"
      ? [...new Set(w.recent)]
          .map((id) => library[id])
          .filter((i) => REGISTRY_ITEMS.includes(i))
      : REGISTRY_ITEMS
  ).filter(
    (i) =>
      (filter === "All" ||
        filter === "Recent" ||
        filter === i.category ||
        (filter === "Favorites" && w.favorites.includes(i.id))) &&
      [i.name, familyName(i), ...i.tags]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  const matches =
    filter === "sections" && sectionFilter !== "All"
      ? results.filter((item) => sectionType(item.id) === sectionFilter)
      : results;
  const preview = useMemo(
    () =>
      b && (solo || draft) ? { ...p, blocks: [{ ...b, hidden: false }] } : p,
    [b, solo, draft, p],
  );
  const split = code && layout.properties && !!b && !b.locked;
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if (
        !(e.ctrlKey || e.metaKey) ||
        modal ||
        layout.expanded ||
        (e.target instanceof HTMLElement &&
          e.target.closest("input,textarea,[contenteditable=true]"))
      )
        return;
      if (e.key.toLowerCase() === "k") {
        e.preventDefault();
        show("commands");
      } else if (e.key.toLowerCase() === "z") {
        e.preventDefault();
        travel(w, e.shiftKey ? "redo" : "undo");
      }
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, [w, modal, layout.expanded]);
  return (
    <>
      <header className="wc-row wc-top">
        <Link
          href="/components"
          title="Return to registry"
          aria-label="WebCraft Studio · Return to registry"
          className="wc-word"
        >
          <Layers /> WebCraft <span>Studio</span>
        </Link>
        <button
          aria-label="Commands"
          title="Commands (Ctrl or ⌘ + K)"
          onClick={() => show("commands")}
        >
          <Command /> <span className="wc-mobile-label">Commands</span>
        </button>
        <button
          aria-label="Projects"
          title="Projects"
          onClick={() => show("projects")}
        >
          <FolderOpen /> <span className="wc-mobile-label">Projects</span>
        </button>
        {w.projects.length === 1 ? (
          <span className="wc-project-name" title={p.name}>
            {p.name}
          </span>
        ) : (
          <select
            aria-label="Active project"
            value={p.uid}
            onChange={(e) => update({ ...w, active: e.target.value })}
          >
            {w.projects.map((x) => (
              <option key={x.uid} value={x.uid}>
                {x.name}
                {x.branch ? " · Staging" : ""}
              </option>
            ))}
          </select>
        )}
        <span className="grow" />
        {(["undo", "redo"] as const).map((dir) => (
          <button
            key={dir}
            title={dir === "undo" ? "Undo" : "Redo"}
            aria-label={dir === "undo" ? "Undo" : "Redo"}
            disabled={!canTravel(p, dir)}
            onClick={() => travel(w, dir)}
          >
            {dir === "undo" ? <Undo2 /> : <Redo2 />}
          </button>
        ))}
        {layout.toggles}
        <button
          title="Dark editor theme"
          aria-label="Dark editor theme"
          aria-pressed={dark}
          onClick={toggleTheme}
        >
          {dark ? <Sun /> : <Moon />}
        </button>
        <button aria-label="Brand" title="Brand" onClick={() => show("brand")}>
          <Palette />
          <span className="wc-mobile-label">Brand</span>
        </button>
        <FolderSyncButton
          key={p.uid}
          p={p}
          files={files}
          css={css}
          draft={!!draft}
          selected={b}
          onConnection={(active) => { setConnected(active); setLocalPreview(active); }}
          importProject={(values) => {
            patch(values);
            pick(undefined);
            setCode(false);
            setSolo(false);
          }}
        />
        <button className="solid" onClick={() => show("export")}>
          <Download />
          Export
        </button>
      </header>
      <SaveWarning message={status} />
      <main
        className="wc-desk"
        data-split={
          split
            ? focusCode
              ? "focus"
              : stacked
                ? "bottom"
                : "side"
            : undefined
        }
        style={
          {
            "--left": layout.layers ? layout.left + "px" : "0px",
            "--right": layout.properties
              ? (code ? layout.editor : layout.right) + "px"
              : "0px",
          } as React.CSSProperties
        }
      >
        <aside
          id="wc-layers"
          aria-label="Page layers"
          hidden={!layout.layers}
          className="wc-layers"
        >
          <div className="wc-row">
            <select
              style={{ flex: 1, minWidth: 0 }}
              aria-label="Current page"
              disabled={!!draft}
              value={p.activePage?.slug ?? ""}
              onChange={(e) =>
                switchPage(openPage(sitePages(p), e.target.value))
              }
            >
              {sitePages(p).map((x) => (
                <option key={x.slug} value={x.slug}>
                  {x.title}
                </option>
              ))}
            </select>
            <button disabled={!!draft} onClick={() => show("pages")}>
              <Plus />
              Pages
            </button>
          </div>
          <div className="wc-row">
            <h3 className="grow">Page layers</h3>
            <span>{p.blocks.length}</span>
          </div>
          <button className="solid wide" onClick={() => show("library")}>
            <Plus />
            Add block
          </button>
          {!!priorData(p).length && (
            <button className="warn" onClick={() => show("health")}>
              Review client data ⚠
            </button>
          )}
          {inspect && !draft && !solo && (
            <details className="wc-drag-library" open>
              <summary>Drag from library</summary>
              <input
                type="search"
                placeholder="Find a block"
                aria-label="Find a block to drag"
                value={findBlock}
                onChange={(e) => find(e.target.value)}
              />
              <div className="wc-list">
                {REGISTRY_ITEMS.filter((i) =>
                  [i.name, ...i.tags]
                    .join(" ")
                    .toLowerCase()
                    .includes(findBlock.trim().toLowerCase()),
                ).map((i) => (
                  <button
                    key={i.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData("text/plain", i.name);
                      start({ source: "library", id: i.id });
                    }}
                    onDragEnd={() => start(undefined)}
                    onClick={() => insert([makeBlock(i.id)])}
                  >
                    <Plus />
                    {i.name}
                  </button>
                ))}
              </div>
            </details>
          )}
          <div className="wc-list">
            {p.blocks.map((block, i) => (
              <button
                draggable={!block.locked}
                key={block.uid}
                data-active={block === b}
                onDragStart={(e) => {
                  e.dataTransfer.setData("text/plain", block.uid);
                  start({ source: "page", id: block.uid });
                }}
                onDragEnd={() => start(undefined)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  if (drag?.source === "page")
                    move(
                      p.blocks.findIndex((x) => x.uid === drag.id),
                      i,
                    );
                  start(undefined);
                }}
                onClick={() => choose(block.uid)}
              >
                {block.locked ? <LockKeyhole /> : <GripVertical />}
                <span>{block.label || library[block.id].name}</span>
                {block.hidden ? <EyeOff /> : block.code ? <Code2 /> : null}
              </button>
            ))}
          </div>
          {index >= 0 && (
            <div className="wc-row">
              {[
                ["Move up", ChevronUp, () => move(index, index - 1)],
                ["Move down", ChevronDown, () => move(index, index + 1)],
                [
                  b?.hidden ? "Show" : "Hide",
                  b?.hidden ? Eye : EyeOff,
                  () => edit({ hidden: !b.hidden }),
                ],
                ["Duplicate", Copy, () => insert([b])],
                [
                  "Remove",
                  Trash2,
                  () => {
                    patch({ blocks: p.blocks.filter((x) => x !== b) });
                    choose(
                      p.blocks[index + 1]?.uid ||
                        p.blocks[index - 1]?.uid ||
                        "",
                    );
                  },
                ],
              ].map(([name, Icon, action]) => {
                const Symbol = Icon as typeof Eye;
                return (
                  <button
                    key={String(name)}
                    disabled={index < 0 || b?.locked}
                    title={String(name)}
                    aria-label={String(name)}
                    onClick={action as () => void}
                  >
                    <Symbol />
                  </button>
                );
              })}
            </div>
          )}
        </aside>
        <Divider
          side="left"
          hidden={!layout.layers}
          value={layout.left}
          resize={layout.setLeft}
          max={340}
        />
        <section className="wc-canvas" data-expanded={layout.expanded}>
          <div className="wc-row wc-bar">
            {connected && (
              <button data-active={localPreview} aria-pressed={localPreview}
                title="View the connected app running at http://localhost:3001"
                onClick={() => setLocalPreview(!localPreview)}>
                {localPreview ? "Back to canvas" : "Local preview"}
              </button>
            )}
            {localPreview ? (
              <>
                <a href={"http://localhost:3001/" + (p.activePage?.slug ?? "")} target="_blank" rel="noreferrer">localhost:3001 ↗</a>
                <button onClick={() => reloadLocal(v => v+1)}>Reload</button>
                <span>Use Add to local for the selected block</span>
              </>
            ) : <>
            <button
              data-active={inspect}
              disabled={layout.expanded}
              onClick={() => {
                setPan(false);
                setInspect(!inspect);
                pick(undefined);
              }}
            >
              <MousePointer2 /> {inspect ? "Finish editing" : "Edit canvas"}
            </button>
            <select
              aria-label="Zoom"
              style={{ width: 82, margin: 0 }}
              value={zoom}
              onChange={(e) => scale(+e.target.value)}
            >
              <option value={0}>Fit</option>
              {[25, 50, 75, 90, 100, 125, 150, 175, 200].map((n) => (
                <option key={n} value={n}>
                  {n}%
                </option>
              ))}
            </select>
            <button
              title="Pan canvas"
              aria-label="Pan canvas"
              data-active={pan}
              aria-pressed={pan}
              onClick={() => setPan(!pan)}
            >
              <Hand />
            </button>
            {(
              [
                ["Fill", 0, Monitor],
                ["Tablet", 768, Tablet],
                ["Mobile", mobileWidth, Smartphone],
              ] as const
            ).map(([label, size, Icon]) => (
              <button
                title={label}
                aria-label={label}
                key={size}
                data-active={size === width}
                aria-pressed={size === width}
                onClick={() => resize(size)}
              >
                <Icon />
              </button>
            ))}
            <button
              aria-label="Responsive preview settings"
              title="Responsive preview settings"
              disabled={layout.expanded}
              onClick={() => show("viewport")}
            >
              <Ruler />
            </button>
            <button
              disabled={!!draft || !b}
              data-active={solo}
              onClick={() => setSolo(!solo)}
            >
              <PanelsTopLeft />
              {solo ? "Show page" : "Isolate"}
            </button>
            </>}
            {layout.fullscreen}
          </div>
          {localPreview ? (
            <div className="wc-frame">
              <iframe key={previewRevision} title="Running local project" src={"http://localhost:3001/" + (p.activePage?.slug ?? "")}
                referrerPolicy="no-referrer" style={{display:"block", margin:"auto", width:width || "100%", height:"100%",border:0}} />
            </div>
          ) : preview.blocks.some((x) => !x.hidden) ? (
            <Preview
              key={p.activePage?.slug ?? ""}
              playback={playback?.uid === b?.uid ? playback : undefined}
              onNavigate={(href) => {
                if (draft || solo) {
                  say("Return to the full page to follow links.");
                  return;
                }
                const slug =
                  href === "#home" ? "" : href.slice(1).replace(/\/$/, "");
                const pages = sitePages(p);
                if (!pages.some((x) => x.slug === slug)) {
                  say(
                    "No destination for " +
                      href +
                      ". Turn on Edit canvas and click the link to connect a page.",
                  );
                  return;
                }
                if (slug === (p.activePage?.slug ?? "")) return;
                const next = openPage(pages, slug);
                update({
                  ...w,
                  projects: w.projects.map((x) =>
                    x === p ? { ...x, ...next } : x,
                  ),
                });
                select(next.blocks?.[0]?.uid ?? "");
                pick(undefined);
                setCode(false);
              }}
              project={preview}
              files={files}
              width={width}
              zoom={zoom}
              pan={pan}
              inspect={inspect && !pan && !layout.expanded}
              tools={
                !draft && !solo && !layout.expanded ? canvasTools : undefined
              }
              onAudit={report}
              onPick={(v) => {
                const block = preview.blocks.find((x) => x.uid === v.uid);
                if (block && v.link && !block.locked) {
                  const field = block.elements?.[v.path]?.href
                    ? ""
                    : (linkField(p, block, v.link) ?? "");
                  setLink({
                    uid: block.uid,
                    field,
                    label: v.link.label,
                    href: v.link.href,
                    picked: v,
                  });
                  show("link");
                  return;
                }
                if (!draft) choose(v.uid);
                layout.setProperties(true);
                pick(v);
                setCode(false);
              }}
            />
          ) : (
            <div
              className="wc-empty"
              data-drop={drag?.source === "library"}
              onDragOver={(e) => {
                if (drag?.source === "library") e.preventDefault();
              }}
              onDrop={(e) => {
                if (drag?.source !== "library") return;
                e.preventDefault();
                insert([makeBlock(drag.id)]);
                start(undefined);
              }}
            >
              <h2>
                {drag?.source === "library"
                  ? "Drop block here"
                  : "Your canvas is empty"}
              </h2>
              <p>
                {p.blocks.length
                  ? "Show a hidden layer or add a block."
                  : "Choose Add block in Page layers to start."}
              </p>
            </div>
          )}
        </section>
        <Divider
          side="right"
          hidden={!layout.properties || (split && (stacked || focusCode))}
          value={code ? layout.editor : layout.right}
          resize={code ? layout.setEditor : layout.setRight}
          max={code ? 640 : 440}
        />
        <aside
          id="wc-properties"
          aria-label="Properties"
          hidden={!layout.properties}
          className="wc-inspector"
        >
          {b ? (
            <>
              <div className="wc-row">
                <h3 className="grow">{b.label || library[b.id].name}</h3>
                <button onClick={() => edit({ locked: !b.locked })}>
                  {b.locked ? (
                    <>
                      <UnlockKeyhole /> Unlock
                    </>
                  ) : (
                    <>
                      <LockKeyhole /> Lock
                    </>
                  )}
                </button>
              </div>
              {inspect && !picked && (
                <p>
                  Click a link to connect a page. Select other elements to style
                  them. In full page view, double-click plain text to edit or
                  drag a section by its handle.
                </p>
              )}
              {picked && picked.uid === b.uid && !b.locked && (
                <ElementPanel
                  b={b}
                  pick={picked}
                  breakpoint={p.breakpoint ?? 640}
                  previewMobile={() => resize(mobileWidth)}
                  edit={edit}
                  close={() => {
                    pick(undefined);
                    setInspect(false);
                  }}
                />
              )}
              {draft && (
                <button className="solid wide" onClick={() => insert([b])}>
                  Add to {p.name}
                </button>
              )}
              <div className="wc-row">
                <button
                  data-active={!code}
                  onClick={() => {
                    setCode(false);
                    focus(false);
                  }}
                >
                  <SlidersHorizontal />
                  Design
                </button>
                <button
                  data-active={code}
                  disabled={b.locked}
                  onClick={() => {
                    setCode(true);
                    setInspect(false);
                    pick(undefined);
                  }}
                >
                  <Code2 />
                  Code
                </button>
                {split && (
                  <>
                    <button
                      className="wc-stack-toggle"
                      title={
                        stacked ? "Split side by side" : "Split below preview"
                      }
                      aria-label={
                        stacked ? "Split side by side" : "Split below preview"
                      }
                      disabled={focusCode}
                      onClick={() => stack(!stacked)}
                    >
                      {stacked ? <Columns2 /> : <Rows2 />}
                    </button>
                    <button
                      title={focusCode ? "Restore split" : "Focus code"}
                      aria-label={focusCode ? "Restore split" : "Focus code"}
                      onClick={() => focus(!focusCode)}
                    >
                      {focusCode ? <Shrink /> : <Expand />}
                    </button>
                  </>
                )}
              </div>
              {b.locked ? (
                <p>Unlock this layer to edit it.</p>
              ) : code ? (
                <Editor
                  key={b.uid}
                  b={b}
                  p={p}
                  files={files}
                  patch={patch}
                  edit={edit}
                />
              ) : (
                <>
                  <details open key={b.uid}>
                    <summary>Content</summary>
                    {b.code !== undefined ? (
                      <p className="warn">
                        Custom TSX active. Reset the usage file in Code to use
                        generated fields.
                      </p>
                    ) : (
                      Object.entries(eg.fields).map(([k, v]) => (
                        <label key={k}>
                          {k
                            .replace(/([A-Z])/g, " $1")
                            .trim()
                            .replace(/href/gi, "destination")
                            .replace(/cta/gi, "Action")
                            .replace(/^./, (s) => s.toUpperCase())}
                          {b.id === "button" && choices[k] ? (
                            <select
                              value={b.props[k] ?? v}
                              onChange={(e) =>
                                edit({
                                  props: { ...b.props, [k]: e.target.value },
                                })
                              }
                            >
                              {choices[k].map((s) => (
                                <option key={s}>{s}</option>
                              ))}
                            </select>
                          ) : (
                            <input
                              value={b.props[k] ?? v}
                              onChange={(e) =>
                                edit({
                                  props: { ...b.props, [k]: e.target.value },
                                })
                              }
                            />
                          )}
                        </label>
                      ))
                    )}
                    {b.id === "button" && (
                      <label>
                        <input
                          type="checkbox"
                          checked={b.props.square !== "true"}
                          onChange={(e) =>
                            edit({
                              props: {
                                ...b.props,
                                square: String(!e.target.checked),
                              },
                            })
                          }
                        />{" "}
                        Pill shape
                      </label>
                    )}
                    {!Object.keys(eg.fields).length && (
                      <p>Use Code to edit this item’s props.</p>
                    )}
                    {Object.keys(b.props).length > 0 && (
                      <button onClick={() => edit({ props: {} })}>
                        Restore default fields
                      </button>
                    )}
                  </details>
                  <details open>
                    <summary>Layout</summary>
                    <Timeline
                      block={b}
                      edit={edit}
                      key={b.uid}
                      send={sendPlayback}
                    />
                    {library[b.id].category === "sections" && (
                      <label>
                        Section variant
                        <select
                          value={b.variant ?? ""}
                          onChange={(e) =>
                            edit({
                              variant: (e.target.value ||
                                undefined) as Block["variant"],
                            })
                          }
                        >
                          <option value="">Follow brand</option>
                          {directionNames.map((n) => (
                            <option
                              key={n}
                              value={directions[n].settings.style}
                            >
                              {n}
                            </option>
                          ))}
                        </select>
                      </label>
                    )}
                    <label>
                      Section ID
                      <input
                        value={b.anchor}
                        onChange={(e) =>
                          edit({
                            anchor: e.target.value.replace(/[^\w-]/g, ""),
                          })
                        }
                      />
                    </label>
                    <label>
                      Vertical space · {b.space}px
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={b.space}
                        onChange={(e) => edit({ space: +e.target.value })}
                      />
                    </label>
                  </details>
                  <details>
                    <summary>Responsive layout</summary>
                    <div className="wc-row">
                      <button
                        type="button"
                        data-active={width === mobileWidth}
                        onClick={() => resize(mobileWidth)}
                      >
                        Phone · {mobileWidth}px
                      </button>
                      <button
                        type="button"
                        onClick={() => resize(p.breakpoint ?? 640)}
                      >
                        At {p.breakpoint ?? 640}px
                      </button>
                    </div>
                    <label>
                      Mobile text alignment
                      <select
                        value={b.mobileAlign ?? ""}
                        onChange={(e) =>
                          edit({
                            mobileAlign: (e.target.value ||
                              undefined) as Block["mobileAlign"],
                          })
                        }
                      >
                        <option value="">Inherit</option>
                        <option>Left</option>
                        <option>Center</option>
                        <option>Right</option>
                      </select>
                    </label>

                    <label>
                      Mobile space · {b.mobileSpace ?? b.space}px
                      <input
                        type="range"
                        max={160}
                        value={b.mobileSpace ?? b.space}
                        onChange={(e) => edit({ mobileSpace: +e.target.value })}
                      />
                    </label>
                    {(
                      [
                        ["visibility", ["All", "Desktop", "Mobile"]],
                        ["align", ["Default", "Left", "Center", "Right"]],
                        [
                          "motion",
                          [
                            "None",
                            "Fade",
                            "Rise",
                            "Zoom",
                            "Blur",
                            "Slide",
                            "Float",
                            "Tilt",
                          ],
                        ],
                      ] as const
                    ).map(([key, options]) => (
                      <label key={key}>
                        {key === "motion"
                          ? "Section motion"
                          : key === "align"
                            ? "Text alignment"
                            : "Show on"}
                        <select
                          value={b[key] || options[0]}
                          onChange={(e) => edit({ [key]: e.target.value })}
                        >
                          {options.map((s) => (
                            <option key={s}>{s}</option>
                          ))}
                        </select>
                      </label>
                    ))}
                    {b.motion &&
                      b.motion !== "None" &&
                      (["duration", "delay"] as const).map((key) => (
                        <label key={key}>
                          {key === "duration" ? "Duration" : "Delay"} ·{" "}
                          {b[key] ?? (key === "duration" ? 600 : 0)} ms
                          <input
                            type="range"
                            min={0}
                            max={5000}
                            step={50}
                            value={b[key] ?? (key === "duration" ? 600 : 0)}
                            onChange={(e) => edit({ [key]: +e.target.value })}
                          />
                        </label>
                      ))}
                    {library[b.id].category === "sections" && (
                      <label>
                        Animated background
                        <select
                          value={b.backdrop?.id ?? ""}
                          onChange={(e) => {
                            const id = e.target.value;
                            edit({
                              backdrop: isBackground(id)
                                ? { id, props: {} }
                                : undefined,
                            });
                          }}
                        >
                          <option value="">None</option>
                          {backgroundIds.map((id) => (
                            <option key={id} value={id}>
                              {library[id].name}
                            </option>
                          ))}
                        </select>
                      </label>
                    )}
                    {!b.backdrop && (
                      <label>
                        Background
                        <input
                          type="color"
                          value={b.background || "#ffffff"}
                          onChange={(e) => edit({ background: e.target.value })}
                        />
                      </label>
                    )}
                    <button
                      onClick={() =>
                        edit({
                          backdrop: undefined,
                          background: undefined,
                          motion: undefined,
                          visibility: undefined,
                          align: undefined,
                          mobileSpace: undefined,
                          mobileAlign: undefined,
                          delay: undefined,
                          duration: undefined,
                          space: 0,
                        })
                      }
                    >
                      Reset layout
                    </button>
                  </details>
                </>
              )}
              <details>
                <summary>Copy, download or install</summary>
                <div className="wc-row">
                  {!priorData(p).length && (
                    <CopyButton label="Copy block" value={portable(p, b)} />
                  )}
                  {b.code === undefined && !priorData(p).length && (
                    <CopyButton label="Copy JSX" value={eg.jsx} />
                  )}
                  <button onClick={download}>
                    <Download />
                    Block ZIP
                  </button>
                </div>
                <h3>Install customized block</h3>
                <p>
                  Save the JSON at your client project root. Review the dry run
                  before installing. Use a Next.js app with Tailwind 4 and @/
                  mapped to src/.
                </p>
                <button
                  onClick={() => {
                    try {
                      assertClean({ ...p, blocks: [b] });
                      const resolved = { ...files, ...p.overrides };
                      saveFile(
                        keyOf(b) + ".json",
                        JSON.stringify(
                          registryItem(
                            b.id,
                            resolved,
                            css,
                            portable(p, b),
                            theme(p),
                            keyOf(b),
                            b.label,
                          ),
                          null,
                          2,
                        ),
                      );
                    } catch (e) {
                      say(String(e));
                    }
                  }}
                >
                  Download JSON
                </button>
                <div className="wc-row">
                  <CopyButton
                    label="Copy dry run"
                    value={
                      "npx shadcn@latest add ./" + keyOf(b) + ".json --dry-run"
                    }
                  />
                  <CopyButton
                    label="Copy install"
                    value={"npx shadcn@latest add ./" + keyOf(b) + ".json"}
                  />
                </div>
              </details>
              <button className="wide" onClick={() => collect([b])}>
                <Bookmark />
                Save variant
              </button>
              {supportsPlayground(b.id) && (
                <Link
                  href={"/playground?item=" + b.id}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-medium hover:bg-muted"
                >
                  <SlidersHorizontal size={14} />
                  Tune in Playground ↗
                </Link>
              )}
              {(library[b.id].category === "templates" ||
                b.id === "newsletter-footer") && (
                <p className="warn">Demo content · review before launch</p>
              )}
              {b.id === "contact-section" && (
                <p className="warn">
                  Contact delivery requires server configuration.
                </p>
              )}
            </>
          ) : (
            <p>Select a block to edit its content and source.</p>
          )}
        </aside>
      </main>
      <footer className="wc-foot">
        <span className="wc-status" role="status">
          {status}
        </span>
        <span>
          {draft ? "Unsaved block" : solo ? "Selected block" : "Full page"} ·{" "}
          {width ? width + " px" : "Fluid"} · {zoom ? zoom + "%" : "Fit"}
        </span>
      </footer>
      <dialog
        className={modal === "commands" ? "wc-palette" : undefined}
        ref={dialog}
        onCancel={close}
        aria-label={modal || "Studio tools"}
      >
        <div className="wc-modal">
          <button aria-label="Close" className="wc-close" onClick={close}>
            <X />
          </button>
          {modal === "commands" && <Commands open={show} />}
          {modal === "link" && link && (
            <>
              <h2>Link page</h2>
              <p>
                {link.label} · {link.href}
              </p>
              <div className="wc-grid">
                {sitePages(p).map((page) => (
                  <button
                    key={page.slug}
                    aria-pressed={link.href === "/" + page.slug}
                    onClick={() => connectPage("/" + page.slug)}
                  >
                    {page.title} · /{page.slug}
                  </button>
                ))}
                <button
                  className="solid"
                  onClick={() => show("new-linked-page")}
                >
                  <Plus />
                  Create page
                </button>
              </div>
              {p.blocks.some((x) => x.anchor && !x.hidden) && (
                <div className="wc-row">
                  <strong>On this page</strong>
                  {p.blocks
                    .filter((x) => x.anchor && !x.hidden)
                    .map((x) => (
                      <button
                        key={x.uid}
                        onClick={() => connectPage("#" + x.anchor)}
                      >
                        #{x.anchor}
                      </button>
                    ))}
                </div>
              )}
              <form
                className="wc-row"
                onSubmit={(e) => {
                  e.preventDefault();
                  connectPage(link.href.trim());
                }}
              >
                <label className="grow">
                  URL or section
                  <input
                    value={link.href}
                    onChange={(e) => setLink({ ...link, href: e.target.value })}
                    placeholder="https://example.com"
                  />
                </label>
                <button disabled={!safeLink(link.href.trim())}>
                  Apply link
                </button>
              </form>
              {link.picked && (
                <button
                  onClick={() => {
                    close();
                    if (!draft) choose(link.uid);
                    pick(link.picked);
                    layout.setProperties(true);
                  }}
                >
                  Edit appearance
                </button>
              )}
            </>
          )}
          {modal === "new-linked-page" && link && (
            <>
              <button onClick={() => show("link")}>Back to links</button>
              <PageManager
                p={p}
                select={switchPage}
                link={(page) => connectPage("/" + page.slug, page)}
              />
            </>
          )}
          {modal === "pages" && <PageManager p={p} select={switchPage} />}
          {modal === "viewport" && (
            <ViewportSettings
              width={width}
              breakpoint={p.breakpoint ?? 640}
              apply={(size, breakpoint) => {
                if (breakpoint !== (p.breakpoint ?? 640)) patch({ breakpoint });
                resize(size);
                scale(0);
                close();
              }}
            />
          )}
          {modal === "review" && <Review p={p} files={files} patch={patch} />}
          {modal === "connect" && (
            <>
              <h2>Connect a local project</h2>
              <p>
                Export a component bundle, extract it and choose the inner
                folder containing its manifest. Run these commands from
                WebCraft’s root, replacing the paths with your folders.
              </p>
              {[" --diff", " --apply --branch feature/webcraft-import"].map(
                (arg, i) => {
                  const command =
                    'node scripts/connect.mjs --target "CLIENT_FOLDER" --bundle "EXTRACTED_FOLDER"' +
                    arg;
                  return (
                    <div key={i}>
                      <h3>{i ? "Apply on a new branch" : "Preview changes"}</h3>
                      <pre>{command}</pre>
                      <CopyButton value={command} />
                    </div>
                  );
                },
              )}
              <p>
                The CLI detects your package manager, TypeScript alias and
                existing files. Add --rename new-name to keep both versions. It
                skips identical files and refuses conflicts. Review dependencies
                and theme tokens before importing the assembled page.
              </p>
              <button onClick={() => show("export")}>Open export</button>
            </>
          )}
          {modal === "health" && (
            <Health p={p} patch={patch} files={files} audit={audit} />
          )}
          {modal === "brief" && <Details p={p} patch={patch} />}
          {modal === "workflow" && (
            <>
              <h2>Client workflow &amp; localization</h2>
              <ClientTools w={w} close={close} />
            </>
          )}
          {modal === "skills" && (
            <AiDesignSkills
              p={p}
              selected={b}
              applyDirection={(settings) => {
                patch(settings);
                close();
              }}
              insert={(blocks) => {
                insert(blocks);
                close();
              }}
            />
          )}
          {modal === "import" && <ImportBlock insert={insert} />}
          {modal === "projects" && <Projects w={w} close={close} />}
          {modal === "brand" && <Brand w={w} />}
          {modal === "connections" && <Connections w={w} />}
          {modal === "export" && (
            <Delivery w={w} files={files} css={css} close={close} />
          )}
          {modal === "library" && (
            <>
              <h2>Block library</h2>
              {!q &&
                (filter === "All" ||
                  (filter === "sections" && sectionFilter === "All")) &&
                suggested.length > 0 && (
                  <div className="wc-row">
                    <small>Suggested · {recommendedStyle}</small>
                    {suggested.map((id) => (
                      <button
                        type="button"
                        key={id}
                        onClick={() =>
                          insert([sectionBlock(id, recommendedStyle)])
                        }
                      >
                        <Plus />
                        {sectionType(id)} · {library[id].name}
                      </button>
                    ))}
                  </div>
                )}
              <div className="wc-library-search">
                <select
                  aria-label="Library category"
                  value={filter}
                  onChange={(e) => {
                    category(e.target.value);
                    setSectionFilter("All");
                  }}
                >
                  {Object.entries({
                    All: "All blocks",
                    text: "Text animations",
                    backgrounds: "Backgrounds",
                    interactive: "Cards & Buttons",
                    effects: "Cursor effects",
                    galleries: "Image & Galleries",
                    motion: "Scroll & Motion",
                    "3d": "3D & WebGL",
                    sections: "Sections",
                    navigation: "Navigation",
                    ui: "UI components",
                    forms: "Forms",
                    feedback: "Feedback",
                    templates: "Site templates",
                    Patterns: "Patterns",
                    Favorites: "Favorites",
                    Recent: "Recent",
                    Saved: "Saved collections",
                  }).map(([id, label]) => (
                    <option key={id} value={id}>
                      {label}
                    </option>
                  ))}
                </select>
                <input
                  type="search"
                  aria-label="Search library"
                  placeholder="Search this category"
                  value={q}
                  onChange={(e) => {
                    search(e.target.value);
                    setSectionFilter("All");
                  }}
                />
              </div>
              {filter === "sections" && (
                <SectionFilters
                  items={results}
                  value={sectionFilter}
                  onChange={setSectionFilter}
                />
              )}
              {filter === "Patterns" ? (
                <div className="wc-grid">
                  {Object.keys(patterns)
                    .filter((s) => s.toLowerCase().includes(q.toLowerCase()))
                    .map((k) => (
                      <button
                        key={k}
                        onClick={() =>
                          insert([
                            pattern(makeBlock("card"), k, kits[p.industry]),
                          ])
                        }
                      >
                        <Plus />
                        {k}
                      </button>
                    ))}
                </div>
              ) : filter === "Saved" ? (
                <>
                  {!!p.blocks.length && (
                    <button onClick={() => collect(p.blocks)}>
                      Save page as collection
                    </button>
                  )}
                  {saved.length ? (
                    saved.map((c, i) => (
                      <div className="wc-row panel" key={i}>
                        <h3 className="grow">
                          {c.name} · {c.blocks.length}
                        </h3>
                        <button onClick={() => insert(c.blocks, c.overrides)}>
                          Insert
                        </button>
                        <button
                          onClick={() => {
                            if (confirm("Remove saved copy?"))
                              update({
                                ...w,
                                collections: w.collections.filter(
                                  (x) => x !== c,
                                ),
                              });
                          }}
                        >
                          Remove
                        </button>
                      </div>
                    ))
                  ) : (
                    <p>No matching saved blocks or collections.</p>
                  )}
                </>
              ) : (
                <div className="wc-grid">
                  {groupBlocks(matches).map((items) => (
                    <BlockCard
                      key={items.map((item) => item.id).join(":")}
                      items={items}
                      favorites={w.favorites}
                      onFavorite={(id) =>
                        update({ ...w, favorites: toggle(w.favorites, id) })
                      }
                      onAdd={(id) => insert([makeBlock(id)])}
                    />
                  ))}
                  {!matches.length && <p>No matching blocks.</p>}
                </div>
              )}
            </>
          )}
        </div>
      </dialog>
      {notice && (
        <div role="status" className="wc-notice">
          {notice}
        </div>
      )}
    </>
  );
}
