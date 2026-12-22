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
    eg = example(b, p);
  const [path, setPath] = useState(""),
    [error, setError] = useState(""),
    [request, setRequest] = useState(""),
    [suggestion, setSuggestion] = useState(""),
    [busy, setBusy] = useState(false);
  const original = path ? files[path] : eg.code;
  const value = path ? (p.overrides[path] ?? original) : (b.code ?? original);
  let issue = "";
  try {
    transform(value, { transforms: ["jsx", "typescript", "imports"] });
    gather(files, [value]);
  } catch (e) {
    issue = String(e);
  }
  function set(value?: string) {
    if (!path) edit({ code: value });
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
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: value,
          instruction: request,
          context: [p.industry, p.font, p.primary, p.secondary, item.name].join(
            ", ",
          ),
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
          {Object.keys(gather(files, [eg.code])).map((x) => (
            <option key={x} value={x}>
              {x}
            </option>
          ))}
        </select>
      </label>
      <p>
        {path
          ? "Source edits affect all uses in this project."
          : "Manual edits detach this block from generated fields until reset."}
      </p>
      <div className="wc-row">
        <CopyButton label="Copy TSX" value={value} />
        <button onClick={format}>Format</button>
        <button
          disabled={
            value === original &&
            (!path ? b.code === undefined : !(path in p.overrides))
          }
          onClick={() => {
            if (confirm("Discard edits to this file?")) set();
          }}
        >
          Reset file
        </button>
      </div>
      {issue && <p role="alert">{issue}</p>}
      <CodeMirror
        key={path}
        value={value}
        height="370px"
        theme="dark"
        extensions={extensions}
        onChange={(v) => set(v)}
      />
      <details>
        <summary>Compare with original</summary>
        <pre>{original}</pre>
      </details>
      <details>
        <summary>Installation · original library item</summary>
        <p>{item.dependencies.join(", ")}</p>
        <div className="wc-row">
          <Install id={item.id} />
        </div>
        <p>Use the component bundle for your customized files.</p>
      </details>
      <details>
        <summary>AI suggestion</summary>
        <p>
          Sending shares this file, your instruction, industry and style
          settings with your configured chat provider.
        </p>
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
