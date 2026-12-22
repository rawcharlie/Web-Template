"use client";
import { useEffect, useState } from "react";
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
        return `factory[${JSON.stringify(alias(path))}]=function(require,exports,module){\n${transform(src, { transforms: ["typescript", "jsx", "imports"], jsxRuntime: "automatic", production: true }).code}\n};`;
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
`;
  return `<!doctype html><html class="${p.dark ? "dark" : "light"}"><head><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data: https:; font-src data:; form-action 'none'; base-uri 'none'"><style>${css.replace(/<\/style/gi, "")} ${theme(p)}</style></head><body><div id="page"></div><script>${script.replace(/<\/script/gi, "<\\/script")}</script></body></html>`;
}
export function Preview({
  project,
  files,
  width,
}: {
  project: Project;
  files: Files;
  width: number;
}) {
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
          sandbox="allow-scripts"
          referrerPolicy="no-referrer"
          srcDoc={html}
          style={{ width: width || "100%" }}
        />
      ) : (
        <p>Building preview…</p>
      )}
    </div>
  );
}
