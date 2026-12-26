"use client";
import { entrances, interactions } from "./motion-plan";
import { directionNames, directions, type DirectionName } from "./directions";
import { designSkillPrompt, suggestions } from "./recommendations";
import { sectionType } from "@/components/showcase/section-filters";
import { useState } from "react";
import Link from "next/link";
import { parse } from "@babel/parser";
import type { Picked, Audit } from "./effects";
import {
  makeBlock,
  sectionBlock,
  library,
  warnings,
  type BrandSettings,
  type Project,
  type Block,
} from "./model";
import { compose, type Files } from "./generate";
import { packages } from "./modules";
import { priorData } from "./identity";
import { CopyButton } from "@/components/showcase/copy-button";

export function ElementPanel({
  b,
  pick,
  breakpoint,
  previewMobile,
  edit,
  close,
}: {
  b: Block;
  pick: Picked;
  breakpoint: number;
  previewMobile: () => void;
  edit: (v: Partial<Block>) => void;
  close: () => void;
}) {
  const data = b.elements?.[pick.path] ?? {};
  const media = ["img", "video", "canvas"].includes(pick.tag.toLowerCase());
  const change = (value: typeof data) =>
    edit({ elements: { ...b.elements, [pick.path]: { ...data, ...value } } });
  return (
    <div className="panel wc-tool">
      <div className="wc-row">
        <h3 className="grow">Selected · {pick.tag}</h3>
        <button onClick={close}>Done</button>
      </div>
      <label>
        Element animation
        <select
          value={data.animation ?? ""}
          onChange={(e) =>
            change({
              animationLabel: pick.tag + " " + pick.path,
              animation: (e.target.value || undefined) as typeof data.animation,
            })
          }
        >
          <option value="">None</option>
          <optgroup label="On entering view">
            {entrances.map((k) => (
              <option key={k}>{k}</option>
            ))}
          </optgroup>
          <optgroup label="On hover, focus or touch">
            {interactions.map((k) => (
              <option key={k}>{k}</option>
            ))}
          </optgroup>
        </select>
      </label>
      {data.animation && (
        <label>
          Duration · {data.animationMs ?? 500} ms
          <input
            type="range"
            min={100}
            max={3000}
            step={50}
            value={data.animationMs ?? 500}
            onChange={(e) => change({ animationMs: Number(e.target.value) })}
          />
        </label>
      )}
      {pick.text && (
        <label>
          Text
          <textarea
            value={data.text ?? pick.text}
            onChange={(e) => change({ text: e.target.value })}
          />
        </label>
      )}
      {(
        [
          ["size", "Font size", 10, 110, 1, 18],
          ["weight", "Weight", 100, 900, 100, 400],
          ["padding", "Padding", 0, 100, 1, 0],
          ["width", "Width %", 5, 100, 1, 100],
          ["height", "Height px", 12, 4000, 1, 48],
        ] as const
      )
        .filter(([key]) => !media || !["size", "weight"].includes(key))
        .map(([key, title, min, max, step, base]) => (
          <label key={key}>
            {title} · {data[key] ?? "Auto"}
            <input
              type="range"
              step={step}
              min={min}
              max={max}
              value={data[key] ?? base}
              onChange={(e) => change({ [key]: +e.target.value })}
            />
          </label>
        ))}
      <details>
        <summary>Mobile overrides · below {breakpoint}px</summary>
        <button type="button" onClick={previewMobile}>
          Preview mobile
        </button>
        {!media && (
          <label>
            Font size · {data.mobileSize ? data.mobileSize + "px" : "Inherit"}
            <input
              type="range"
              min={10}
              max={110}
              value={data.mobileSize ?? data.size ?? 18}
              onChange={(e) => change({ mobileSize: +e.target.value })}
            />
          </label>
        )}
        <label>
          Width · {data.mobileWidth ? data.mobileWidth + "%" : "Inherit"}
          <input
            type="range"
            min={5}
            max={100}
            value={data.mobileWidth ?? data.width ?? 100}
            onChange={(e) => change({ mobileWidth: +e.target.value })}
          />
        </label>
        {(data.mobileWidth || data.mobileSize) && (
          <button
            type="button"
            onClick={() =>
              change({ mobileWidth: undefined, mobileSize: undefined })
            }
          >
            Reset mobile overrides
          </button>
        )}
      </details>
      {!media && (
        <>
          <label>
            Text color
            <input
              type="color"
              value={data.color || "#151927"}
              onChange={(e) => change({ color: e.target.value })}
            />
          </label>
          <div className="wc-row">
            {(["left", "center", "right"] as const).map((align) => (
              <button
                key={align}
                data-active={align === data.align}
                onClick={() => change({ align })}
              >
                {align}
              </button>
            ))}
          </div>
        </>
      )}
      <p>
        Element edits follow the rendered position in the assembled page. Check
        after changing the layout.
      </p>
      <button
        onClick={() => {
          const elements = { ...b.elements };
          delete elements[pick.path];
          edit({ elements });
          close();
        }}
      >
        Reset element
      </button>
    </div>
  );
}

export function ImportBlock({ insert }: { insert: (blocks: Block[]) => void }) {
  const [label, name] = useState("My component"),
    [code, set] = useState(
      "export default function Intro(){return <h2>Welcome</h2>}",
    ),
    [error, report] = useState("");
  function add() {
    try {
      const tree = parse(code, {
        sourceType: "module",
        plugins: ["jsx", "typescript"],
      });
      if (!tree.program.body.some((s) => s.type === "ExportDefaultDeclaration"))
        throw Error("Include a default export for the component.");
      insert([
        {
          ...makeBlock("card"),
          label: label.trim() || "Imported TSX",
          code: tree.program.directives.some(
            (d) => d.value.value === "use client",
          )
            ? code
            : '"use client";\n' + code,
        },
      ]);
    } catch (e) {
      report(String(e));
    }
  }
  return (
    <>
      <h2>Import React component</h2>
      <p>
        Paste a trusted TSX module with a default export and no required props.
        Shared library aliases work in the preview. External packages require
        installation in the exported app.
      </p>
      <label>
        Layer name
        <input value={label} onChange={(e) => name(e.target.value)} />
      </label>
      <input
        type="file"
        accept=".tsx,.jsx"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          if (f) {
            name(f.name.replace(/\.[jt]sx$/, ""));
            set(await f.text());
          }
        }}
      />
      <textarea
        aria-label="Component TSX"
        rows={14}
        value={code}
        onChange={(e) => set(e.target.value)}
      />
      {error && <p role="alert">{error}</p>}
      <button className="solid" onClick={add}>
        Insert and preview
      </button>
    </>
  );
}

export function Health({
  p,
  files,
  audit,
  patch,
}: {
  p: Project;
  files: Files;
  audit?: Audit;
  patch: (v: Partial<Project>) => void;
}) {
  const stale = priorData(p);
  let deps: string[] = [];
  const issues = warnings(p);
  try {
    const sources = compose(p, files);
    deps = packages(
      Object.entries(sources)
        .filter(([path]) => /\.[jt]sx?$/.test(path))
        .map(([, v]) => v),
    );
    for (const [path, src] of Object.entries(sources)) {
      if (/example\.com|placeholder image|\+1 \(555\)|lorem ipsum/i.test(src))
        issues.push("Review sample content in " + path);
    }
  } catch (e) {
    issues.push(String(e));
  }
  if (audit) {
    if (audit.overflow) issues.push("Horizontal overflow at the preview width");
    if (audit.missingAlt)
      issues.push("Images missing alt attributes: " + audit.missingAlt);
    if (audit.unlabelled)
      issues.push("Fields without accessible labels: " + audit.unlabelled);
    if (audit.contrast)
      issues.push("Possible low-contrast text: " + audit.contrast);
    for (const hash of new Set(audit.broken))
      issues.push("Missing navigation destination " + hash);
    for (const id of new Set(audit.duplicates))
      issues.push("Repeated ID: " + id);
  }
  return (
    <>
      <h2>Project health</h2>
      <p>
        Static source checks and a quick audit of the current preview. Test
        other widths and run a production build before release.
      </p>
      {stale.map((x) => (
        <div className="panel" key={x}>
          <p role="alert">Previous client value · {x.slice(0, 80)}</p>
          <p>
            {p.blocks
              .filter((b) => JSON.stringify(b).includes(x))
              .map((b) => b.label || library[b.id].name)
              .join(", ") || "Shared source"}
          </p>
          <button
            onClick={() => {
              const value = prompt(
                "Replace this exact value in visible content, overrides and custom TSX. Review the result.",
                p.name,
              );
              if (value === null) return;
              const replace = (s: string) => s.split(x).join(value);
              const map = (r: Record<string, string>) =>
                Object.fromEntries(
                  Object.entries(r).map(([k, v]) => [k, replace(v)]),
                );
              patch({
                blocks: p.blocks.map((b) => ({
                  ...b,
                  props: map(b.props),
                  code: b.code && replace(b.code),
                  elements:
                    b.elements &&
                    Object.fromEntries(
                      Object.entries(b.elements).map(([k, v]) => [
                        k,
                        { ...v, text: v.text && replace(v.text) },
                      ]),
                    ),
                })),
                overrides: map(p.overrides),
              });
            }}
          >
            Replace value
          </button>
        </div>
      ))}
      {issues.map((s, i) => (
        <p key={i} className="warn">
          {s}
        </p>
      ))}
      {!issues.length && !stale.length && (
        <p>No problems detected by these checks.</p>
      )}
      <h3>Package requirements</h3>
      <p>{deps.join(" · ") || "No extra packages detected"}</p>
      {deps.length > 0 && (
        <CopyButton
          label="Copy npm install"
          value={"npm install " + deps.join(" ")}
        />
      )}
      <p>
        Preview supports bundled dependencies. Additional packages are declared
        in the full export. Review third-party packages and versions before
        installing.
      </p>
    </>
  );
}

export function Details({
  p,
  patch,
}: {
  p: Project;
  patch: (v: Partial<Project>) => void;
}) {
  return (
    <>
      <h2>Client brief</h2>
      <p>Private workspace details stay out of website exports.</p>
      <div className="wc-grid">
        {[
          "Client contact",
          "Deadline",
          "Budget",
          "Payment status",
          "Hosting",
          "Repository URL",
          "Domain renewal",
          "Maintenance",
        ].map((k) => (
          <label key={k}>
            {k}
            <input
              type={/Deadline|renewal/.test(k) ? "date" : "text"}
              value={p.details?.[k] || ""}
              onChange={(e) =>
                patch({ details: { ...p.details, [k]: e.target.value } })
              }
            />
          </label>
        ))}
      </div>
      <label>
        Requirements and deliverables
        <textarea
          rows={5}
          value={p.notes}
          onChange={(e) => patch({ notes: e.target.value })}
        />
      </label>
      <CopyButton
        label="Copy project planning prompt"
        value={
          "Create a sitemap, content checklist, delivery milestones and integration plan for this " +
          p.industry +
          " website. Brief: " +
          p.notes +
          ". Current sections: " +
          p.blocks.map((b) => b.label || b.id).join(", ") +
          ". Flag demo features and missing assets."
        }
      />
    </>
  );
}

export function AiDesignSkills({
  p,
  selected,
  applyDirection,
  insert,
}: {
  p: Project;
  selected?: Block;
  applyDirection: (settings: BrandSettings) => void;
  insert: (blocks: Block[]) => void;
}) {
  const rec = suggestions(p, selected);
  const [active, setActive] = useState<DirectionName>(rec.style);
  const dir = directions[active];
  const prompt = designSkillPrompt(p, active);

  return (
    <>
      <h2>AI design skills</h2>
      <p>
        Apply coordinated art-direction presets, insert missing recommended
        sections, or copy a project-aware AI design skill prompt.
      </p>
      <div className="wc-grid">
        {directionNames.map((name) => {
          const item = directions[name];
          return (
            <button
              type="button"
              key={name}
              aria-pressed={active === name}
              onClick={() => setActive(name)}
            >
              <span
                className="swatch"
                style={{ background: item.settings.primary }}
              />
              {name}
            </button>
          );
        })}
      </div>
      <div className="panel">
        <h3>
          {active} · {dir.settings.style}
        </h3>
        <p>{dir.brief}</p>
        <p>
          {dir.settings.heading} / {dir.settings.font} · {dir.settings.radius}px
          corners · {dir.settings.dark ? "Dark" : "Light"} canvas
        </p>
        <div className="wc-row">
          <button
            type="button"
            className="solid"
            onClick={() => applyDirection(dir.settings)}
          >
            Apply {active} style
          </button>
          <CopyButton label="Copy skill prompt" value={prompt} />
          <Link href="/ai-kit" className="underline">
            Open AI Kit &amp; MCP ↗
          </Link>
        </div>
      </div>
      {rec.picks.length > 0 && (
        <>
          <h3>Recommended next sections · {rec.style}</h3>
          <div className="wc-row">
            {rec.picks.map((id) => (
              <button
                type="button"
                key={id}
                onClick={() => insert([sectionBlock(id, rec.style)])}
              >
                + {sectionType(id)} · {library[id].name}
              </button>
            ))}
          </div>
        </>
      )}
    </>
  );
}
