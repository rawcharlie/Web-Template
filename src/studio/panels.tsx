"use client";
import { snapshot, priorData, track } from "./identity";
import { art } from "./patterns";
import { useState } from "react";
import { Download, Plus, Copy, FolderOpen, RotateCcw } from "lucide-react";
import { createZipBlob } from "@/lib/zip";
import { CopyButton } from "@/components/showcase/copy-button";
import { archive, compose, type Files } from "./generate";
import {
  integrations,
  checklist,
  library,
  create,
  kits,
  palettes,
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
export function Projects({ w, close }: Props) {
  const [name, setName] = useState(""),
    [industry, setIndustry] = useState("Creative studio"),
    [starter, setStarter] = useState("kit");
  function add(p: Project) {
    update({ ...w, projects: [p, ...w.projects], active: p.uid });
    close();
  }
  return (
    <>
      <h2>My projects</h2>
      <p>
        Private to this browser and address. Download a backup before clearing
        site data.
      </p>
      <form
        className="wc-grid"
        onSubmit={(e) => {
          e.preventDefault();
          if (name.trim()) add(create(name.trim(), industry, starter));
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
            value={industry}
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
            {Object.values(library)
              .filter((i) => i.category === "templates")
              .map((i) => (
                <option key={i.id} value={i.id}>
                  {i.name}
                </option>
              ))}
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
            <h3>{p.name}</h3>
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
  const p = current(w);
  const patch = (x: Partial<Project>) => change(w, x);
  return (
    <>
      <h2>Brand & business</h2>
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
            {["Draft", "Development", "Client review", "Delivered"].map((s) => (
              <option key={s}>{s}</option>
            ))}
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
              if (f.size > 1000000 || !/^image\/(png|jpeg|webp)$/.test(f.type))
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
      <label>
        Art direction
        <select
          value={p.style || ""}
          onChange={(e) => patch({ style: e.target.value || undefined })}
        >
          <option value="">Original</option>
          {Object.keys(art).map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
      </label>
      <h3>Style presets</h3>
      <div className="wc-row">
        {Object.entries(palettes).map(([key, [primary, secondary, font]]) => (
          <button
            key={key}
            onClick={() =>
              patch({ primary, secondary, font: font as Project["font"] })
            }
          >
            <span style={{ background: primary }} className="swatch" />
            {key}
          </button>
        ))}
      </div>
      <div className="wc-grid">
        {(["primary", "secondary"] as const).map((k) => (
          <label key={k}>
            {k} · {p[k]}
            <input
              type="color"
              value={p[k]}
              onChange={(e) => patch({ [k]: e.target.value })}
            />
          </label>
        ))}
        <label>
          Typeface
          <select
            value={p.font}
            onChange={(e) => patch({ font: e.target.value as Project["font"] })}
          >
            {["system-ui", "Georgia", "Arial", "monospace"].map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </label>
        <label>
          Radius · {p.radius}px
          <input
            type="range"
            min="0"
            max="32"
            value={p.radius}
            onChange={(e) => patch({ radius: +e.target.value })}
          />
        </label>
        <label>
          <input
            type="checkbox"
            checked={p.dark}
            onChange={() => patch({ dark: !p.dark })}
          />{" "}
          Dark canvas
        </label>
      </div>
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
  const p = current(w);
  let paths: string[] = [],
    error = "";
  try {
    paths = Object.keys(compose(p, files));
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
  function download(partial: boolean) {
    const stamp = new Date().toISOString();
    saveFile(
      "webcraft-" + (partial ? "blocks" : "project") + ".zip",
      createZipBlob(archive(p, files, css, partial)),
    );
    change(
      w,
      { exports: [stamp, ...p.exports] },
      { history: snapshot(p, w.history) },
    );
    close();
  }
  return (
    <>
      <h2>Export & delivery</h2>
      <p>
        {p.name} · {paths.length} source files · Next.js / TypeScript / Tailwind
        4
      </p>
      <div className="wc-row">
        <button
          className="solid"
          disabled={!!error || !p.blocks.some((b) => !b.hidden)}
          onClick={() => download(false)}
        >
          <Download />
          Next.js project
        </button>
        <button
          disabled={!!error || !p.blocks.some((b) => !b.hidden)}
          onClick={() => download(true)}
        >
          Component bundle
        </button>
        <CopyButton label="Copy review prompt" value={prompt} />
      </div>
      <p>
        Component bundles include the assembled page and theme for manual
        merging. Review existing files before replacing anything. Private notes
        stay out of both archives.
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
