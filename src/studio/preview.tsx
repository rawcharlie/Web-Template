"use client";
import { inspectorScript, type Picked, type Audit } from "./effects";
import { rewrite, resolveAlias } from "./modules";
import { useEffect, useState, useRef } from "react";
import { alias, compose, type Files } from "./generate";
import { theme, type Project } from "./model";
let runtime: Promise<string> | undefined;
export async function frame(p: Project, files: Files) {
  runtime ??= fetch("/studio/runtime")
    .then((r) => {
      if (!r.ok) throw Error("Could not load preview runtime");
      return r.text();
    })
    .catch((e) => {
      runtime = undefined;
      throw e;
    });
  const [bundle, { transform }] = await Promise.all([
    runtime,
    import("sucrase"),
  ]);
  const css = Array.from(document.styleSheets, (s) => {
    try {
      return Array.from(s.cssRules, (r) => r.cssText).join("\n");
    } catch {
      return "";
    }
  }).join("\n");
  const source = Object.entries(compose(p, files))
    .map(([path, src]) => {
      try {
        return `factory[${JSON.stringify(alias(path))}]=function(require,exports,module){\n${
          transform(
            rewrite(src, (s) => resolveAlias(s, path)),
            {
              transforms: ["typescript", "jsx", "imports"],
              jsxRuntime: "automatic",
              production: true,
            },
          ).code
        }\n};`;
      } catch (e) {
        throw Error(path + " — " + String(e));
      }
    })
    .join("\n");
  const script = `
window.onerror=(message)=>{document.body.textContent=String(message)}
document.addEventListener("click",event=>{const a=event.target.closest("a");if(a&&!a.getAttribute("href")?.startsWith("#"))event.preventDefault()})
window.fetch=async()=>({ok:false});
${bundle}
const factory=Object.create(null)
${source}
function load(id){
if(Object.hasOwn(window.modules,id))return window.modules[id]
if(!factory[id])throw Error("Preview cannot resolve "+id)
const m={exports:{}}
window.modules[id]=m.exports
factory[id](load,m.exports,m)
return window.modules[id]=m.exports
}
window.mount(load("@/app/page").default)
${inspectorScript}
`;
  return `<!doctype html><html class="${p.dark ? "dark" : "light"}"><head><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data: https:; font-src data:; form-action 'none'; base-uri 'none'"><style>.inspecting [data-layer] *:hover:not(:has(*:hover)){outline:2px solid #6044ed!important;cursor:crosshair!important}${css.replace(/<\/style/gi, "")} ${theme(p)}</style></head><body><div id="page"></div><script>${script.replace(/<\/script/gi, "<\\/script")}</script></body></html>`;
}
export function Preview({
  project,
  files,
  width,
  inspect,
  onPick,
  onAudit,
  zoom,
}: {
  inspect: boolean;
  onPick: (x: Picked) => void;
  onAudit: (a: Audit) => void;
  zoom: number;
  project: Project;
  files: Files;
  width: number;
}) {
  const ref = useRef<HTMLIFrameElement>(null);
  function sync() {
    ref.current?.contentWindow?.postMessage(
      { kind: "inspect", active: inspect },
      "*",
    );
  }
  useEffect(() => {
    ref.current?.contentWindow?.postMessage(
      { kind: "inspect", active: inspect },
      "*",
    );
    function receive(e: MessageEvent) {
      if (!ref.current || e.source !== ref.current.contentWindow || !e.data)
        return;
      const v = e.data;
      if (
        v.kind === "picked" &&
        inspect &&
        typeof v.text === "string" &&
        typeof v.tag === "string" &&
        typeof v.path === "string" &&
        /^\d+(\.\d+)*$/.test(v.path) &&
        project.blocks.some((b) => b.uid === v.uid)
      )
        onPick(v);
      if (
        v.kind === "audit" &&
        Array.isArray(v.broken) &&
        Array.isArray(v.duplicates) &&
        [...v.broken, ...v.duplicates].every((x) => typeof x === "string")
      )
        onAudit(v);
    }
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, [inspect, onPick, onAudit, project]);
  const [html, setHtml] = useState(""),
    [error, setError] = useState("");
  useEffect(() => {
    let live = true;
    const timer = setTimeout(
      () =>
        frame(project, files).then(
          (out) => {
            if (live) {
              setHtml(out);
              setError("");
            }
          },
          (e) => {
            if (live) setError(String(e));
          },
        ),
      350,
    );
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [project, files]);
  return (
    <div className="wc-frame">
      {error && <p role="alert">{error}</p>}
      {html ? (
        <iframe
          title="Project preview"
          ref={ref}
          onLoad={sync}
          sandbox="allow-scripts"
          referrerPolicy="no-referrer"
          srcDoc={html}
          style={{ width: width || "100%", zoom: zoom / 100 }}
        />
      ) : (
        <p>Building preview…</p>
      )}
    </div>
  );
}
