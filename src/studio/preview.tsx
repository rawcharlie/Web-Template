"use client";
import type { Playback } from "./motion-plan";
import {
  timelineScript,
  inspectorScript,
  type Picked,
  type Audit,
} from "./effects";
import { rewrite, sourceCandidates } from "./modules";
import { useEffect, useState, useRef } from "react";
import { alias, compose, type Files } from "./generate";
import { theme, type Project } from "./model";
import { canvasScript } from "./canvas-script";
import { CanvasTools, type CanvasActions } from "./canvas-tools";
let runtime: Promise<string> | undefined;
export async function frame(p: Project, files: Files, editor = false) {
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
  const sources = compose(p, files);
  const source = Object.entries(sources)
    .map(([path, src]) => {
      try {
        return `factory[${JSON.stringify(alias(path))}]=function(require,exports,module){\n${
          transform(
            rewrite(src, (s) => {
              const target = sourceCandidates(s, path).find((k) =>
                Object.hasOwn(sources, k),
              );
              return target ? alias(target) : s;
            }),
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
document.addEventListener("click",event=>{
 const a=event.target.closest("a[href]")
 if(!a)return
 const href=a.getAttribute("href")
 event.preventDefault()
 if(inspectMode || !event.isTrusted)return
 if(href.startsWith("#")){
   const section=document.getElementById(href.slice(1))
   if(section){section.scrollIntoView();return}
 }
 if(href.startsWith("/")||href.startsWith("#"))parent.postMessage({kind:"navigate",href},"*")
},true)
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
${editor ? canvasScript + "\n" + timelineScript : ""}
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
  onNavigate,
  zoom,
  tools,
  pan,
  playback,
}: {
  playback?: Playback;
  pan: boolean;
  tools?: CanvasActions;
  inspect: boolean;
  onPick: (x: Picked) => void;
  onAudit: (a: Audit) => void;
  onNavigate: (href: string) => void;
  zoom: number;
  project: Project;
  files: Files;
  width: number;
}) {
  const ref = useRef<HTMLIFrameElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [available, setAvailable] = useState(0);
  const origin = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setAvailable(Math.floor(entry.contentRect.width)),
    );
    observer.observe(viewport.current!);
    return () => observer.disconnect();
  }, []);
  const ratio = zoom
    ? zoom / 100
    : width && available
      ? Math.min(1, available / width)
      : 1;
  const scroll = useRef(0);
  useEffect(() => {
    ref.current?.contentWindow?.postMessage(
      { kind: "wc-timeline", time: "reset", ...playback },
      "*",
    );
  }, [playback]);
  function sync() {
    if (playback)
      ref.current?.contentWindow?.postMessage(
        { kind: "wc-timeline", ...playback },
        "*",
      );
    ref.current?.contentWindow?.postMessage(
      { kind: "resume", y: scroll.current },
      "*",
    );
    ref.current?.contentWindow?.postMessage(
      { kind: "inspect", active: inspect, selection: tools?.selection },
      "*",
    );
  }
  useEffect(() => {
    ref.current?.contentWindow?.postMessage(
      { kind: "inspect", active: inspect, selection: tools?.selection },
      "*",
    );
    function receive(e: MessageEvent) {
      if (!ref.current || e.source !== ref.current.contentWindow || !e.data)
        return;
      const v = e.data;
      if (
        v.kind === "navigate" &&
        !inspect &&
        !pan &&
        typeof v.href === "string" &&
        /^[#\/][a-z0-9-]*\/?$/i.test(v.href)
      ) {
        onNavigate(v.href);
      }
      if (v.kind === "position" && Number.isFinite(v.y)) scroll.current = v.y;
      if (
        v.kind === "picked" &&
        inspect &&
        typeof v.text === "string" &&
        typeof v.tag === "string" &&
        (!v.link ||
          (typeof v.link.href === "string" &&
            typeof v.link.label === "string" &&
            typeof v.link.first === "boolean")) &&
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
  }, [inspect, onPick, onAudit, onNavigate, pan, project, tools?.selection]);
  const [html, setHtml] = useState(""),
    [error, setError] = useState("");
  useEffect(() => {
    let live = true;
    const timer = setTimeout(
      () =>
        frame(project, files, true).then(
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
    <div className="wc-frame" ref={viewport}>
      {error && <p role="alert">{error}</p>}
      {html ? (
        <div
          className="wc-stage"
          style={{ width: width || available || "100%", zoom: ratio }}
        >
          <iframe
            title="Project preview"
            ref={ref}
            onLoad={sync}
            sandbox="allow-scripts"
            referrerPolicy="no-referrer"
            srcDoc={html}
            style={{ width: "100%" }}
          />
          {pan ? (
            <div
              className="wc-pan"
              aria-label="Drag to pan"
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                origin.current = { x: e.clientX, y: e.clientY };
              }}
              onPointerMove={(e) => {
                if (
                  !e.currentTarget.hasPointerCapture(e.pointerId) ||
                  !viewport.current
                )
                  return;
                const dx = origin.current.x - e.clientX,
                  dy = origin.current.y - e.clientY;
                origin.current = { x: e.clientX, y: e.clientY };
                const before = viewport.current.scrollLeft;
                viewport.current.scrollLeft += dx;
                ref.current?.contentWindow?.postMessage(
                  {
                    kind: "pan",
                    delta: dy / ratio,
                    dx: (dx - viewport.current.scrollLeft + before) / ratio,
                  },
                  "*",
                );
              }}
            />
          ) : (
            inspect &&
            tools && (
              <CanvasTools frame={ref} blocks={project.blocks} tools={tools} />
            )
          )}
        </div>
      ) : (
        <p>Building preview…</p>
      )}
    </div>
  );
}
