"use client";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { EditorView } from "@codemirror/view";
import { useState } from "react";
import { transform } from "sucrase";
import { CopyButton } from "@/components/showcase/copy-button";
import { Install } from "./actions";
import { library, type Block, type Project } from "./model";
import { example, gather, type Files } from "./generate";
const extensions = [
  javascript({ jsx: true, typescript: true }),
  EditorView.lineWrapping,
];
export default function Editor({
  b,
  p,
  files,
  patch,
  edit,
}: {
  b: Block;
  p: Project;
  files: Files;
  patch: (x: Partial<Project>) => void;
  edit: (x: Partial<Block>) => void;
}) {
  const item = library[b.id],
    eg = example(b, p, true);
  const catalog = {
    ...files,
    ...p.overrides,
    "src/config/site.ts": "export const siteConfig = {}",
  };
  const [path, setPath] = useState(""),
    [error, setError] = useState(""),
    [request, setRequest] = useState(""),
    [access, setAccess] = useState(""),
    [suggestion, setSuggestion] = useState(""),
    [image, setImage] = useState(""),
    [busy, setBusy] = useState(false);
  const original = path
    ? files[path]
    : (b.originalCode ?? (b.label ? b.code : undefined) ?? eg.code);
  const value = path ? (p.overrides[path] ?? original) : (b.code ?? original);
  let issue = "";
  let sources = path ? [path] : [];
  try {
    transform(value, { transforms: ["jsx", "typescript", "imports"] });
    sources = Array.from(
      new Set([
        ...sources,
        ...Object.keys(gather(catalog, [b.code ?? eg.code])),
      ]),
    );
  } catch (e) {
    issue = String(e);
  }
  function set(value?: string) {
    if (!path)
      edit(
        b.label
          ? { code: value ?? original, originalCode: original }
          : { code: value },
      );
    else {
      const overrides = { ...p.overrides };
      if (value === undefined) delete overrides[path];
      else overrides[path] = value;
      patch({ overrides });
    }
  }
  async function format() {
    try {
      const [{ format }, ts, estree] = await Promise.all([
        import("prettier/standalone"),
        import("prettier/plugins/typescript"),
        import("prettier/plugins/estree"),
      ]);
      set(
        await format(value, {
          parser: "typescript",
          plugins: [ts.default, estree.default],
        }),
      );
      setError("");
    } catch (e) {
      setError(String(e));
    }
  }
  async function ask() {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/studio/suggest", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(access ? { Authorization: "Bearer " + access } : {}),
        },
        body: JSON.stringify({
          image: image || undefined,
          source: value,
          instruction: request,
          context: [
            p.industry,
            p.font,
            p.primary,
            p.secondary,
            item.name,
            "Visible layers: " +
              p.blocks
                .filter((x) => !x.hidden)
                .map((x) => x.id + "#" + x.anchor)
                .join(", "),
            "Keep siteConfig bindings for client fields.",
          ].join(", "),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw Error(data.error);
      setSuggestion(data.code);
    } catch (e) {
      setError(String(e));
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="wc-editor">
      <label>
        Edit file
        <select
          value={path}
          onChange={(e) => {
            setPath(e.target.value);
            setSuggestion("");
          }}
        >
          <option value="">Block usage · this instance</option>
          {sources
            .filter((s) => s in files || Object.hasOwn(p.overrides, s))
            .map((x) => (
              <option key={x} value={x}>
                {x}
              </option>
            ))}
        </select>
      </label>
      <p>
        {path
          ? "Source edits affect all uses in this project."
          : "Keep siteConfig references to preserve brand updates. Manual TSX replaces visual fields until reset."}
      </p>
      <div className="wc-row">
        <CopyButton label="Copy TSX" value={value} />
        <button onClick={format}>Format</button>
        <button
          disabled={
            (!!path && !Object.hasOwn(files, path)) ||
            (value === original &&
              (!path
                ? !!b.label || b.code === undefined
                : !(path in p.overrides)))
          }
          onClick={() => {
            if (confirm("Discard edits to this file?")) set();
          }}
        >
          Reset file
        </button>
      </div>
      {issue && <p role="alert">{issue}</p>}
      <div className="wc-source">
        <CodeMirror
          key={path}
          value={value}
          height="370px"
          theme="dark"
          extensions={extensions}
          onChange={(v) => set(v)}
        />
      </div>
      <details>
        <summary>Compare with original</summary>
        <pre>{original}</pre>
      </details>
      {!b.label && (
        <details>
          <summary>Installation · original library item</summary>
          <p>{item.dependencies.join(", ")}</p>
          <div className="wc-row">
            <Install id={item.id} />
          </div>
          <p>Use the component bundle for your customized files.</p>
        </details>
      )}
      <details>
        <summary>AI suggestion</summary>
        <label>
          Studio chat access key
          <input
            type="password"
            autoComplete="off"
            placeholder="Required for hosted suggestions"
            value={access}
            onChange={(e) => setAccess(e.target.value)}
          />
        </label>
        <p>
          Use your Studio access key here. Keep the provider API key on the
          server.
        </p>
        <p>
          Sending shares this file, your instruction, industry, style settings,
          visible layer names and any attached reference image with your
          configured chat provider.
        </p>
        <label>
          Reference screenshot · optional, requires a vision model
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => {
              const file = e.currentTarget.files?.[0];
              setImage("");
              setError("");
              if (!file) return;
              if (
                file.size > 2000000 ||
                !["image/png", "image/jpeg", "image/webp"].includes(file.type)
              ) {
                e.currentTarget.value = "";
                setError("Use a PNG, JPEG or WebP up to 2 MB.");
                return;
              }
              const input = e.currentTarget;
              const reader = new FileReader();
              reader.onload = () => {
                if (input.files?.[0] === file) setImage(String(reader.result));
              };
              reader.readAsDataURL(file);
            }}
          />
        </label>
        <textarea
          value={request}
          placeholder="Describe a change…"
          onChange={(e) => setRequest(e.target.value)}
        />
        <div className="wc-row">
          <button disabled={busy || !request.trim()} onClick={ask}>
            {busy ? "Waiting…" : "Send to provider"}
          </button>
          <CopyButton
            label="Copy prompt"
            value={[request, p.industry, p.primary, p.font, value].join("\n")}
          />
        </div>
        {suggestion && (
          <>
            <pre>{suggestion}</pre>
            <button
              onClick={() => {
                set(suggestion);
                setSuggestion("");
              }}
            >
              Apply reviewed suggestion
            </button>
          </>
        )}
      </details>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
