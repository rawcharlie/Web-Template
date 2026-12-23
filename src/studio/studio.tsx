"use client";
import { Gallery } from "./gallery";
import { pattern, patterns } from "./patterns";
import { kits } from "./model";
import { Review } from "./review";
import { ElementPanel, Health, Details, ImportBlock } from "./tools";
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
  Star,
  Download,
  X,
  Palette,
  FolderOpen,
  Plug,
  Code2,
  SlidersHorizontal,
  Bookmark,
  History,
} from "lucide-react";
import { CopyButton } from "@/components/showcase/copy-button";
import { Projects, Brand, Connections, Delivery, saveFile } from "./panels";
import {
  priorData,
  personal,
  uniqueAnchors,
  snapshot,
  assertClean,
  keyOf,
} from "./identity";
import { portable } from "./generate";
import {
  travel,
  canTravel,
  useWorkspace,
  current,
  update,
  change,
} from "./store";
import {
  makeBlock,
  theme,
  library,
  toggle,
  type Block,
  type Project,
  type Workspace,
} from "./model";
import { example, registryItem, archive, gather, type Files } from "./generate";
import { createZipBlob } from "@/lib/zip";
import { Preview } from "./preview";
import "@/app/studio/studio.css";
const Editor = dynamic(() => import("./editor"), {
  ssr: false,
  loading: () => <p>Loading editor…</p>,
});
type Input = { files: Files; css: string };
export function Studio(props: Input) {
  const { w, message } = useWorkspace();
  return (
    <div className="wc">
      {w ? (
        <Desk key={current(w).uid} {...props} w={w} status={message || ""} />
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
}: Input & { w: Workspace; status: string }) {
  const p = current(w);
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
  const [modal, show] = useState(""),
    [selected, select] = useState(
      () =>
        new URLSearchParams(location.search).get("block") ||
        p.blocks[0]?.uid ||
        "",
    ),
    [code, setCode] = useState(false),
    [width, resize] = useState(0),
    [solo, setSolo] = useState(false),
    [filter, category] = useState("sections"),
    [q, search] = useState(""),
    [notice, say] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const [draft, stage] = useState<Block | undefined>(() => {
    const item = new URLSearchParams(location.search).get("item");
    return item && Object.hasOwn(library, item) ? makeBlock(item) : undefined;
  });
  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const item = query.get("item"),
      uid = query.get("block");
    if (item || uid) window.history.replaceState(null, "", "/studio");
  }, []);
  useEffect(() => {
    if (modal) dialog.current?.showModal();
    else dialog.current?.close();
  }, [modal]);
  useEffect(() => {
    if (!notice) return;
    const id = setTimeout(() => say(""), 3000);
    return () => clearTimeout(id);
  }, [notice]);
  const close = () => show("");
  const b = draft || p.blocks.find((x) => x.uid === selected) || p.blocks[0];
  const index = p.blocks.indexOf(b);
  const eg = b && example(b, p);
  const patch = (x: Partial<Project>) => change(w, x);
  function edit(x: Partial<Block>) {
    if (b.locked && x.locked === undefined) return;
    if (draft) stage({ ...draft, ...x });
    else patch({ blocks: p.blocks.map((v) => (v === b ? { ...v, ...x } : v)) });
  }
  function choose(uid: string) {
    pick(undefined);
    stage(undefined);
    select(uid);
    setCode(false);
  }
  function insert(blocks: Block[], overrides: Files = {}) {
    const added = uniqueAnchors(
      blocks.map((x) => ({ ...x, uid: crypto.randomUUID() })),
      p.blocks.map((x) => x.anchor),
    );
    if (!added.length) return;
    const next = [...p.blocks];
    next.splice(index < 0 ? p.blocks.length : index + 1, 0, ...added);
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
    if (p.blocks[i].locked || p.blocks[j].locked) return;
    const blocks = [...p.blocks];
    blocks.splice(j, 0, ...blocks.splice(i, 1));
    patch({ blocks });
  }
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
      say("Saved to My library");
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
  const matches = (
    filter === "Recent"
      ? w.recent.map((id) => library[id])
      : Object.values(library)
  ).filter(
    (i) =>
      (filter === "All" ||
        filter === "Recent" ||
        filter === i.category ||
        (filter === "Favorites" && w.favorites.includes(i.id))) &&
      [i.name, ...i.tags].join(" ").toLowerCase().includes(q.toLowerCase()),
  );
  const preview = useMemo(
    () =>
      b && (solo || draft) ? { ...p, blocks: [{ ...b, hidden: false }] } : p,
    [b, solo, draft, p],
  );
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if (
        !(e.ctrlKey || e.metaKey) ||
        modal ||
        (e.target instanceof HTMLElement &&
          e.target.closest("input,textarea,[contenteditable=true]"))
      )
        return;
      if (e.key.toLowerCase() === "z") {
        e.preventDefault();
        travel(w, e.shiftKey ? "redo" : "undo");
      }
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, [w, modal]);
  return (
    <>
      <header className="wc-row wc-top">
        <Link href="/components" title="Return to registry" className="wc-word">
          <Layers /> WebCraft <span>Studio</span>
        </Link>
        <button onClick={() => show("projects")}>
          <FolderOpen />
          Projects
        </button>
        <select
          aria-label="Active project"
          value={p.uid}
          onChange={(e) => update({ ...w, active: e.target.value })}
        >
          {w.projects.map((x) => (
            <option key={x.uid} value={x.uid}>
              {x.name}
            </option>
          ))}
        </select>
        <span className="grow wc-status">{status}</span>
        {(["undo", "redo"] as const).map((dir) => (
          <button
            key={dir}
            disabled={!canTravel(p, dir)}
            onClick={() => travel(w, dir)}
          >
            {dir === "undo" ? "Undo" : "Redo"}
          </button>
        ))}
        <button onClick={() => show("brand")}>
          <Palette />
          Brand
        </button>
        <button onClick={() => show("connections")}>
          <Plug />
          Integrations
        </button>
        <button className="solid" onClick={() => show("export")}>
          <Download />
          Export
        </button>
      </header>
      <main className={"wc-desk" + (code ? " coding" : "")}>
        <aside className="wc-layers">
          <div className="wc-row">
            <h3 className="grow">Page layers</h3>
            <span>{p.blocks.length}</span>
          </div>
          <button className="solid wide" onClick={() => show("library")}>
            <Plus />
            Add block
          </button>
          <div className="wc-row">
            <button
              onClick={() => {
                category("Page designs");
                search("");
                show("library");
              }}
            >
              Page designs
            </button>
            <button onClick={() => show("import")}>Import TSX</button>
            <button onClick={() => show("health")}>
              Health {priorData(p).length ? "⚠" : ""}
            </button>
          </div>
          <div className="wc-list">
            {p.blocks.map((block, i) => (
              <button
                draggable={!block.locked}
                key={block.uid}
                data-active={block === b}
                onDragStart={(e) =>
                  e.dataTransfer.setData("text/plain", String(i))
                }
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const from = e.dataTransfer.getData("text/plain");
                  if (from) move(+from, i);
                }}
                onClick={() => choose(block.uid)}
              >
                {block.locked ? "🔒" : <GripVertical />}
                <span>{block.label || library[block.id].name}</span>
                {block.hidden ? <EyeOff /> : block.code ? <Code2 /> : null}
              </button>
            ))}
          </div>
          {!p.blocks.length && (
            <p>Start with a template or add your first section.</p>
          )}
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
                    p.blocks[index + 1]?.uid || p.blocks[index - 1]?.uid || "",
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
          <hr />
          <button
            className="wide"
            onClick={() => {
              category("Saved");
              show("library");
            }}
          >
            <Bookmark />
            My library · {w.collections.length}
          </button>
          <button
            className="wide"
            disabled={!p.blocks.length}
            onClick={() => collect(p.blocks)}
          >
            Save collection
          </button>
          <button
            className="wide"
            onClick={() => {
              update({
                ...w,
                history: snapshot(p, w.history),
              });
              say("Snapshot saved");
            }}
          >
            <History />
            Save snapshot
          </button>
          <button onClick={() => show("brief")}>Client brief</button>
          <button onClick={() => show("review")}>Client review</button>
          <button onClick={() => show("connect")}>Connect project</button>
          <Link className="back" href="/components">
            ← Browse all components
          </Link>
        </aside>
        <section className="wc-canvas">
          <div className="wc-row wc-bar">
            <button
              data-active={inspect}
              onClick={() => {
                setInspect(!inspect);
                pick(undefined);
              }}
            >
              Select element
            </button>
            <select
              aria-label="Zoom"
              style={{ width: 82, margin: 0 }}
              value={zoom}
              onChange={(e) => scale(+e.target.value)}
            >
              {[50, 75, 90, 100, 125].map((n) => (
                <option key={n} value={n}>
                  {n}%
                </option>
              ))}
            </select>
            <span className="grow">
              {draft ? "Unsaved block" : solo ? "Selected block" : "Full page"}
            </span>
            {(
              [
                ["Fill", 0, Monitor],
                ["Tablet", 768, Tablet],
                ["Mobile", 390, Smartphone],
              ] as const
            ).map(([label, size, Icon]) => (
              <button
                title={label}
                aria-label={label}
                key={size}
                data-active={size === width}
                onClick={() => resize(size)}
              >
                <Icon />
                {size || ""}
              </button>
            ))}
            <button
              disabled={!!draft}
              data-active={solo}
              onClick={() => setSolo(!solo)}
            >
              <PanelsTopLeft />
              {solo ? "Show page" : "Isolate"}
            </button>
          </div>
          {preview.blocks.some((x) => !x.hidden) ? (
            <Preview
              project={preview}
              files={files}
              width={width}
              zoom={zoom}
              inspect={inspect}
              onAudit={report}
              onPick={(v) => {
                if (!draft) choose(v.uid);
                pick(v);
                setCode(false);
              }}
            />
          ) : (
            <div className="wc-empty">
              <h2>Your canvas is empty</h2>
              <button onClick={() => show("library")}>Browse blocks</button>
            </div>
          )}
        </section>
        <aside className="wc-inspector">
          {b ? (
            <>
              <div className="wc-row">
                <h3 className="grow">{b.label || library[b.id].name}</h3>
                <button onClick={() => edit({ locked: !b.locked })}>
                  {b.locked ? "Unlock" : "Lock"}
                </button>
              </div>
              {inspect && !picked && (
                <p>
                  Click a heading, button, image or container in the preview.
                </p>
              )}
              {picked && picked.uid === b.uid && !b.locked && (
                <ElementPanel
                  b={b}
                  pick={picked}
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
                <button data-active={!code} onClick={() => setCode(false)}>
                  <SlidersHorizontal />
                  Design
                </button>
                <button data-active={code} onClick={() => setCode(true)}>
                  <Code2 />
                  Code
                </button>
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
                  {b.code !== undefined ? (
                    <p className="warn">
                      Custom TSX active. Reset the usage file in Code to use
                      generated fields.
                    </p>
                  ) : (
                    Object.entries(eg.fields).map(([k, v]) => (
                      <label key={k}>
                        {k.replace(/([A-Z])/g, " $1")}
                        {/href/i.test(k) && (
                          <select
                            aria-label="Link to section"
                            value=""
                            onChange={(e) => {
                              if (e.target.value)
                                edit({
                                  props: { ...b.props, [k]: e.target.value },
                                });
                            }}
                          >
                            <option value="">Link to section…</option>
                            {p.blocks
                              .filter((x) => x.anchor && !x.hidden)
                              .map((x) => (
                                <option key={x.uid} value={"#" + x.anchor}>
                                  #{x.anchor}
                                </option>
                              ))}
                          </select>
                        )}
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
                  <label>
                    Section ID
                    <input
                      value={b.anchor}
                      onChange={(e) =>
                        edit({ anchor: e.target.value.replace(/[^\w-]/g, "") })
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
                  <details>
                    <summary>Responsive layout & motion</summary>
                    {(["duration", "delay"] as const).map((key) => (
                      <label key={key}>
                        {key} · {b[key] ?? (key === "duration" ? 600 : 0)} ms
                        <input
                          type="range"
                          min="0"
                          max="3000"
                          step="50"
                          value={b[key] ?? (key === "duration" ? 600 : 0)}
                          onChange={(e) => edit({ [key]: +e.target.value })}
                        />
                      </label>
                    ))}
                    <label>
                      Mobile space · {b.mobileSpace ?? b.space}px
                      <input
                        type="range"
                        max={100}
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
                        {key}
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
                    <label>
                      Background
                      <input
                        type="color"
                        value={b.background || "#ffffff"}
                        onChange={(e) => edit({ background: e.target.value })}
                      />
                    </label>
                    <button
                      onClick={() =>
                        edit({
                          background: undefined,
                          motion: undefined,
                          visibility: undefined,
                          align: undefined,
                          mobileSpace: undefined,
                          delay: undefined,
                          duration: undefined,
                          space: 0,
                        })
                      }
                    >
                      Reset layout
                    </button>
                  </details>
                  {Object.keys(b.props).length > 0 && (
                    <button onClick={() => edit({ props: {} })}>
                      Restore default fields
                    </button>
                  )}
                </>
              )}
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
              <details>
                <summary>Install customized block</summary>
                <p>
                  Save the JSON at your client project root. Review the dry run
                  before installing. Use a Next.js app with Tailwind 4 and @/
                  mapped to src/.
                </p>
                <button
                  onClick={() => {
                    try {
                      assertClean({ ...p, blocks: [b] });
                      const resolved = Object.fromEntries(
                        Object.entries(files).map(([k, v]) => [
                          k,
                          p.overrides[k] ?? v,
                        ]),
                      );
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
      <dialog
        ref={dialog}
        onCancel={close}
        aria-label={modal || "Studio tools"}
      >
        <div className="wc-modal">
          <button aria-label="Close" className="wc-close" onClick={close}>
            <X />
          </button>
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
              <input
                type="search"
                placeholder="Search components or tags"
                value={q}
                onChange={(e) => search(e.target.value)}
              />
              <div className="wc-row">
                {[
                  "Page designs",
                  "Patterns",
                  "All",
                  "sections",
                  "navigation",
                  "ui",
                  "forms",
                  "feedback",
                  "templates",
                  "Favorites",
                  "Recent",
                  "Saved",
                ].map((k) => (
                  <button
                    key={k}
                    data-active={k === filter}
                    onClick={() => category(k)}
                  >
                    {k}
                  </button>
                ))}
              </div>
              {filter === "Page designs" ? (
                <Gallery insert={insert} query={q} />
              ) : filter === "Patterns" ? (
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
                w.collections.length ? (
                  w.collections.map((c, i) => (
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
                              collections: w.collections.filter((x) => x !== c),
                            });
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  ))
                ) : (
                  <p>Save a variant or collection to reuse it here.</p>
                )
              ) : (
                <div className="wc-grid">
                  {matches.map((i) => (
                    <div key={i.id} className="panel">
                      <div className="wc-row">
                        <h3 className="grow">{i.name}</h3>
                        <button
                          aria-label={"Favorite " + i.name}
                          data-active={w.favorites.includes(i.id)}
                          onClick={() =>
                            update({
                              ...w,
                              favorites: toggle(w.favorites, i.id),
                            })
                          }
                        >
                          <Star />
                        </button>
                      </div>
                      <p>{i.description}</p>
                      <button onClick={() => insert([makeBlock(i.id)])}>
                        <Plus />
                        Add
                      </button>
                    </div>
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
