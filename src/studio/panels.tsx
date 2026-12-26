"use client";
import { REGISTRY_ITEMS } from "@/registry";
import { snapshot, priorData, track } from "./identity";
import {
  applyCopy,
  branchStatus,
  discardStage,
  editableCopy,
  handoff,
  localizePage,
  promote,
  reviewCopy,
  stageProject,
} from "./client-work";
import { openPage, sitePages, selectedSite } from "./pages";
import { BrandStudio } from "./brand-studio";
import { editions, editionProject } from "./editions";
import { useState } from "react";
import { Download, Plus, Copy, FolderOpen, RotateCcw } from "lucide-react";
import { createZipBlob } from "@/lib/zip";
import { stampExport } from "./folder-sync";
import { CopyButton } from "@/components/showcase/copy-button";
import { archive, websiteSources, type Files } from "./generate";
import {
  integrations,
  checklist,
  create,
  kits,
  warnings,
  schema,
  toggle,
  type Project,
  type Workspace,
} from "./model";
import { update, current, change, restoreWorkspace } from "./store";
type Props = { w: Workspace; close: () => void };
export function saveFile(name: string, data: Blob | string) {
  const url = URL.createObjectURL(
    typeof data === "string"
      ? new Blob([data], { type: "application/json" })
      : data,
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
export function ClientTools({ w, close }: Props) {
  const p = current(w);
  const [code, language] = useState("");
  const [title, name] = useState("");
  const [raw, setRaw] = useState("");
  const [message, report] = useState("");
  const count = editableCopy(p).length;
  const status = branchStatus(w, p);
  const pages = sitePages(p);
  const localizedPages = pages.filter((x) => x.language);
  let rows: ReturnType<typeof reviewCopy> = [];
  let invalid = "";
  if (raw)
    try {
      rows = reviewCopy(p, raw);
    } catch {
      invalid = "No matching changes. Check the page and original text.";
    }
  return (
    <details className="panel" open={!!p.branch}>
      <summary>
        Client workflow · {p.activePage?.title ?? "Home"}
        {p.activePage?.language ? ` [${p.activePage.language}]` : ""}
      </summary>
      <h3>Copy review</h3>
      <p>
        Share an offline form containing {count} editable text fields from
        visible, unlocked blocks on this page. Check the text before sharing.
        Custom code, links and private notes are excluded.
      </p>
      <button
        disabled={!count}
        onClick={() =>
          saveFile(
            "review-copy.html",
            new Blob([handoff(p)], { type: "text/html" }),
          )
        }
      >
        Download client form
      </button>
      <label>
        Review returned changes
        <input
          type="file"
          accept=".json"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            e.target.value = "";
            setRaw("");
            report("");
            if (!f) return;
            if (f.size > 2000000) {
              report("Choose a file under 2 MB.");
              return;
            }
            try {
              setRaw(await f.text());
            } catch {
              report("Could not read file.");
            }
          }}
        />
      </label>
      {invalid && <p role="alert">{invalid}</p>}
      {rows.map((row) => (
        <div key={row.uid + row.key} style={{ overflowWrap: "anywhere" }}>
          <strong>
            {row.section} · {row.key}
          </strong>
          <p>
            <del>{row.before}</del> → <ins>{row.after}</ins>
          </p>
        </div>
      ))}
      {!!rows.length && (
        <div className="wc-row">
          <button
            className="solid"
            onClick={() => {
              change(w, { blocks: applyCopy(p, raw) });
              setRaw("");
              close();
            }}
          >
            Apply {rows.length} edits
          </button>
          <button type="button" onClick={() => setRaw("")}>
            Clear
          </button>
        </div>
      )}
      <h3>Language version</h3>
      <p>
        Copy the current page to a new route with language metadata (including
        automatic RTL for ar, he, ur, fa). Translate the content and adjust
        links in Studio.
      </p>
      <div className="wc-row">
        {[
          ["hi", "Hindi"],
          ["es", "Spanish"],
          ["fr", "French"],
          ["de", "German"],
          ["ar", "Arabic"],
          ["ja", "Japanese"],
        ].map(([presetCode, presetLabel]) => (
          <button
            type="button"
            key={presetCode}
            onClick={() => {
              language(presetCode);
              if (!title.trim()) name(presetLabel);
            }}
          >
            {presetCode}
          </button>
        ))}
      </div>
      <div className="wc-grid">
        <label>
          Language code
          <input
            value={code}
            placeholder="hi"
            onChange={(e) => language(e.target.value)}
          />
        </label>
        <label>
          Page title
          <input
            value={title}
            maxLength={60}
            onChange={(e) => name(e.target.value)}
          />
        </label>
      </div>
      <button
        disabled={!title.trim() || !code.trim()}
        onClick={() => {
          try {
            change(w, localizePage(p, code, title));
            close();
          } catch (e) {
            report((e as Error).message);
          }
        }}
      >
        Create /
        {[code.trim().toLowerCase(), p.activePage?.slug]
          .filter(Boolean)
          .join("-") || "…"}
      </button>
      {localizedPages.length > 0 && (
        <div className="wc-row">
          <small>Localized routes:</small>
          {localizedPages.map((lp) => (
            <button
              type="button"
              key={lp.slug}
              onClick={() => {
                change(w, openPage(pages, lp.slug));
                close();
              }}
            >
              /{lp.slug} [{lp.language}]
            </button>
          ))}
        </div>
      )}
      <h3>Local staging</h3>
      <p>
        Preview changes in an independent draft. Applying a draft replaces the
        original pages, brand settings and source overrides and saves a
        snapshot. Business settings and integrations stay with the original.
      </p>
      {status && (
        <p className={status.stale ? "warn" : undefined}>
          {status.stale
            ? "Original has newer edits or is missing — reconcile before applying."
            : `In sync with ${status.origin?.name ?? "original"} · ${status.changedBlocks} block changes · ${status.pageCount} pages`}
        </p>
      )}
      {p.branch ? (
        <div className="wc-row">
          <button
            className="solid"
            disabled={!!status?.stale}
            onClick={() => {
              try {
                const next = promote(w, p);
                if (
                  confirm(
                    "Apply this draft to the original project and save a snapshot?",
                  )
                ) {
                  update(next);
                  close();
                }
              } catch (e) {
                report((e as Error).message);
              }
            }}
          >
            Apply draft to original
          </button>
          {w.projects.length > 1 && (
            <button
              type="button"
              onClick={() => {
                if (confirm("Discard this staging draft and return to original?")) {
                  update(discardStage(w, p));
                  close();
                }
              }}
            >
              Discard draft
            </button>
          )}
        </div>
      ) : (
        <button
          onClick={() => {
            const draft = stageProject(p);
            update({
              ...w,
              active: draft.uid,
              projects: [draft, ...w.projects],
            });
            close();
          }}
        >
          Create staging draft
        </button>
      )}
      {message && (
        <p className="warn" role="alert">
          {message}
        </p>
      )}
    </details>
  );
}
export function Projects({ w, close }: Props) {
  const [name, setName] = useState(""),
    [industry, setIndustry] = useState("Creative studio"),
    [starter, setStarter] = useState("kit");
  const edition = editions.find((e) => e.id === starter);
  function add(p: Project) {
    update({ ...w, projects: [p, ...w.projects], active: p.uid });
    close();
  }
  return (
    <>
      <h2>My projects</h2>
      <ClientTools w={w} close={close} />
      <p>
        Private to this browser and address. Download a backup before clearing
        site data.
      </p>
      <form
        className="wc-grid"
        onSubmit={(e) => {
          e.preventDefault();
          if (name.trim())
            add(
              edition
                ? editionProject(edition.id, name.trim())
                : create(name.trim(), industry, starter),
            );
        }}
      >
        <label>
          Client name
          <input
            required
            value={name}
            placeholder="e.g. Harbour Dental"
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label>
          Industry
          <select
            value={edition?.industry ?? industry}
            disabled={!!edition}
            onChange={(e) => setIndustry(e.target.value)}
          >
            {Object.keys(kits).map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
        </label>
        <label>
          Starting point
          <select value={starter} onChange={(e) => setStarter(e.target.value)}>
            <option value="kit">Six-section starter</option>
            <option value="blank">Blank canvas</option>
            <optgroup label="Studio editions">
              {editions.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </optgroup>
            {REGISTRY_ITEMS.filter((i) => i.category === "templates").map(
              (i) => (
                <option key={i.id} value={i.id}>
                  {i.name}
                </option>
              ),
            )}
          </select>
        </label>
        <button className="solid" disabled={!name.trim()}>
          <Plus />
          Create project
        </button>
      </form>
      {w.projects.map((p) => (
        <div key={p.uid} className="wc-row panel">
          <div className="grow">
            <h3>
              {p.name}
              {p.branch ? " · Staging" : ""}
            </h3>
            <p>
              {p.industry} · {p.stage} · {p.blocks.length} blocks ·{" "}
              {new Date(p.updated).toLocaleDateString()}
            </p>
          </div>
          <button
            onClick={() => {
              update({ ...w, active: p.uid });
              close();
            }}
          >
            <FolderOpen />
            Open
          </button>
          <button
            onClick={() =>
              add({
                ...track(p, { name: p.name + " copy" }),
                uid: crypto.randomUUID(),
                name: p.name + " copy",
                branch: undefined,
                review: undefined,
                feedback: [],
                details: {},
                notes: "",
                stage: "Draft",
                checks: [],
                exports: [],
                updated: Date.now(),
              })
            }
          >
            <Copy />
            Duplicate
          </button>
          {w.projects.length > 1 && (
            <button
              onClick={() => {
                if (confirm("Remove " + p.name + " and its version history?")) {
                  const projects = w.projects.filter((x) => x !== p);
                  update({
                    ...w,
                    projects,
                    active: w.active === p.uid ? projects[0].uid : w.active,
                    history: w.history.filter((h) => h.uid !== p.uid),
                  });
                }
              }}
            >
              Remove
            </button>
          )}
        </div>
      ))}
      <div className="wc-row">
        <p>
          Backups contain all clients, code and history. Keep them private. Save
          to a synced folder for a cloud copy. Review links and passcodes are
          excluded.
        </p>
        <button
          onClick={async () => {
            const content = JSON.stringify(w, (key, value) =>
              key === "review" && value?.password ? undefined : value,
            );
            const picker = (
              window as Window & {
                showSaveFilePicker?: (options: {
                  suggestedName: string;
                }) => Promise<FileSystemFileHandle>;
              }
            ).showSaveFilePicker;
            const name =
              "webcraft-" + new Date().toISOString().slice(0, 10) + ".json";
            if (!picker) return saveFile(name, content);
            try {
              const handle = await picker.call(window, { suggestedName: name });
              const dest = await handle.createWritable();
              await dest.write(content);
              await dest.close();
            } catch (e) {
              if (!(e instanceof DOMException && e.name === "AbortError"))
                saveFile(name, content);
            }
          }}
        >
          <Download />
          Back up workspace
        </button>
        <label>
          Restore trusted JSON backup
          <input
            type="file"
            accept=".json"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              try {
                const data = schema.parse(JSON.parse(await f.text()));
                if (
                  confirm(
                    "Replace this workspace with the backup? Only restore trusted code.",
                  )
                ) {
                  restoreWorkspace(data);
                  close();
                }
              } catch {
                alert("This file is not a valid studio backup.");
              }
            }}
          />
        </label>
      </div>
      <h3>History · {current(w).name}</h3>
      <button
        onClick={() =>
          update({ ...w, history: snapshot(current(w), w.history) })
        }
      >
        Save snapshot
      </button>
      {w.history
        .filter((h) => h.uid === w.active)
        .map((h, i) => (
          <button
            key={i}
            onClick={() =>
              add({
                ...h,
                review: undefined,
                uid: crypto.randomUUID(),
                name: h.name + " restored",
                updated: Date.now(),
              })
            }
          >
            <RotateCcw />
            Restore copy · {new Date(h.updated).toLocaleString()}
          </button>
        ))}
      <p>Exports and manual snapshots keep the last 50 versions per project.</p>
    </>
  );
}
export function Brand({ w }: { w: Workspace }) {
  const [business, setBusiness] = useState(false);
  const p = current(w);
  const patch = (x: Partial<Project>) => change(w, x);
  return (
    <>
      <h2>Brand & business</h2>
      <div className="wc-row">
        <button data-active={!business} onClick={() => setBusiness(false)}>
          Design system
        </button>
        <button data-active={business} onClick={() => setBusiness(true)}>
          Business details
        </button>
      </div>
      {!business ? (
        <BrandStudio w={w} />
      ) : (
        <>
          <p>
            These defaults flow into generated blocks. Custom code and field
            overrides stay independent.
          </p>
          <div className="wc-grid">
            {(
              [
                "name",
                "email",
                "phone",
                "address",
                "website",
                "description",
                "notes",
              ] as const
            ).map((k) => (
              <label key={k}>
                {k === "notes" ? "Private notes" : k}
                <input
                  value={p[k]}
                  onChange={(e) => patch({ [k]: e.target.value })}
                />
              </label>
            ))}
            <label>
              Stage
              <select
                value={p.stage}
                onChange={(e) => patch({ stage: e.target.value })}
              >
                {["Draft", "Development", "Client review", "Delivered"].map(
                  (s) => (
                    <option key={s}>{s}</option>
                  ),
                )}
              </select>
            </label>
            <label>
              Logo URL
              <input
                value={p.logo.startsWith("data:") ? "" : p.logo}
                onChange={(e) => patch({ logo: e.target.value })}
              />
            </label>
            <label>
              Upload logo
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  if (
                    f.size > 1000000 ||
                    !/^image\/(png|jpeg|webp)$/.test(f.type)
                  )
                    return alert("Choose a PNG, JPEG or WebP below 1 MB.");
                  const reader = new FileReader();
                  reader.onload = () => patch({ logo: String(reader.result) });
                  reader.readAsDataURL(f);
                }}
              />
            </label>
          </div>
          {p.logo && (
            <button onClick={() => patch({ logo: "" })}>Remove logo</button>
          )}
        </>
      )}
    </>
  );
}
export function Connections({ w }: { w: Workspace }) {
  const p = current(w);
  return (
    <>
      <h2>Integrations</h2>
      <p>
        Use public values only. Hosted links appear below the page. Cloudinary
        supplies the split hero image. Analytics runs in the exported project
        only.
      </p>
      <div className="wc-grid">
        <label>
          Contact provider
          <select
            value={p.integration.provider || "webhook"}
            onChange={(e) =>
              change(w, {
                integration: { ...p.integration, provider: e.target.value },
              })
            }
          >
            <option value="webhook">Webhook / Spring Boot</option>
            <option value="resend">Resend email</option>
            <option value="supabase">Supabase inquiries</option>
          </select>
        </label>
        {Object.entries(integrations).map(([key, hint]) => (
          <label key={key}>
            {key}
            {["Contact", "Supabase"].includes(key) ? (
              <p>{hint}</p>
            ) : (
              <input
                placeholder={hint}
                value={p.integration[key] || ""}
                onChange={(e) =>
                  change(w, {
                    integration: { ...p.integration, [key]: e.target.value },
                  })
                }
              />
            )}
          </label>
        ))}
      </div>
      <p>
        Payments open hosted checkout. Verify order fulfillment separately. The
        preview blocks navigation and contact delivery.
      </p>
    </>
  );
}
export function Delivery({
  w,
  files,
  css,
  close,
}: Props & { files: Files; css: string }) {
  const project = current(w);
  const pages = sitePages(project);
  const active = project.activePage?.slug ?? "";
  const [mode, setMode] = useState("all");
  const [selected, setSelected] = useState([active]);
  const p =
    mode === "all"
      ? project
      : selectedSite(
          project,
          mode === "current" || !selected.length ? [active] : selected,
        );
  const disabled = mode === "selected" && !selected.length;
  let paths: string[] = [],
    error = "";
  try {
    paths = Object.keys(websiteSources(p, files));
    if (priorData(p).length)
      error =
        "Review previous client details under Project health before export.";
  } catch (e) {
    error = String(e);
  }
  const prompt = `Review this Next.js and Tailwind 4 project for a ${p.industry} client. Keep @/* mapped to src/*. Use primary ${p.primary}, ${p.font}, ${p.radius}px corners. Preserve custom code. Blocks: ${p.blocks
    .filter((b) => !b.hidden)
    .map((b) => b.id)
    .join(
      ", ",
    )}. Review: ${warnings(p).join(" ")}. Check responsive layouts, accessibility and backend delivery before release.`;
  async function download(partial: boolean) {
    const stamp = new Date().toISOString();
    const entries = archive(partial ? project : p, files, css, partial);
    saveFile(
      "webcraft-" + (partial ? "blocks" : "project") + ".zip",
      createZipBlob(partial ? entries : await stampExport(entries)),
    );
    change(
      w,
      { exports: [stamp, ...p.exports] },
      { history: snapshot(project, w.history) },
    );
    close();
  }
  return (
    <>
      <h2>Export & delivery</h2>
      {pages.length > 1 && (
        <>
          <label>
            ZIP contents
            <select value={mode} onChange={(e) => setMode(e.target.value)}>
              <option value="all">Complete website</option>
              <option value="current">
                Current page · {project.activePage?.title ?? "Home"}
              </option>
              <option value="selected">Selected pages</option>
            </select>
          </label>
          {mode === "selected" &&
            pages.map((x) => (
              <label key={x.slug}>
                <input
                  type="checkbox"
                  checked={selected.includes(x.slug)}
                  onChange={() => setSelected(toggle(selected, x.slug))}
                />{" "}
                {x.title} · /{x.slug}
              </label>
            ))}
          {disabled && <p role="alert">Select a page to export.</p>}
          {mode !== "all" && !disabled && (
            <p>{sitePages(p)[0].title} opens at / in this ZIP.</p>
          )}
        </>
      )}
      <p>
        {p.name} · {paths.length} source files · Next.js / TypeScript / Tailwind
        4
      </p>
      <div className="wc-row">
        <button
          className="solid"
          disabled={
            disabled ||
            !!error ||
            !sitePages(p).some((x) => x.blocks.some((b) => !b.hidden))
          }
          onClick={() => download(false)}
        >
          <Download />
          Download Next.js ZIP
        </button>
        <button
          disabled={!!error || !project.blocks.some((b) => !b.hidden)}
          onClick={() => download(true)}
        >
          Current page components
        </button>
        <CopyButton label="Copy review prompt" value={prompt} />
      </div>
      <p>
        Component bundles include the active page and theme for manual merging.
        Review existing files before replacing anything. Private notes stay out
        of both archives.
      </p>
      {error && <p role="alert">{error}</p>}
      {warnings(p).map((warning) => (
        <p className="warn" key={warning}>
          {warning}
        </p>
      ))}
      <details>
        <summary>View source file list</summary>
        {paths.map((x) => (
          <p key={x}>{x}</p>
        ))}
      </details>
      <h3>
        Delivery checklist · {p.checks.length}/{checklist.length}
      </h3>
      {checklist.map((c) => (
        <label key={c}>
          <input
            type="checkbox"
            checked={p.checks.includes(c)}
            onChange={() => change(w, { checks: toggle(p.checks, c) })}
          />{" "}
          {c}
        </label>
      ))}
      {p.exports.length > 0 && (
        <details>
          <summary>Past exports</summary>
          {p.exports.map((t) => (
            <p key={t}>{new Date(t).toLocaleString()}</p>
          ))}
        </details>
      )}
    </>
  );
}
