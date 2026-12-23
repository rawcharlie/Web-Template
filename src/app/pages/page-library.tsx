"use client";
import { useRef, useState } from "react";
import { ArrowUpRight, Download, Maximize2, X } from "lucide-react";
import {
  templates,
  renderDesign,
  templateBlocks,
  type Design,
} from "@/studio/pages";
import { create } from "@/studio/model";
import { archive } from "@/studio/generate";
import { stampExport } from "@/studio/folder-sync";
import { createZipBlob } from "@/lib/zip";

export function PageLibrary({ css }: { css: string }) {
  const [kind, filter] = useState("All");
  const [preview, select] = useState<Design>();
  const [error, fail] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  async function download(d: Design) {
    try {
      fail("");
      const project = {
        ...create(d.name, "Creative studio", "blank"),
        email: "hello@example.com",
        blocks: templateBlocks(d),
      };
      const entries = await stampExport(archive(project, {}, css));
      const a = document.createElement("a");
      a.href = URL.createObjectURL(createZipBlob(entries));
      a.download = d.name.toLowerCase().replaceAll(" ", "-") + ".zip";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    } catch (e) {
      fail(String(e));
    }
  }
  function actions(d: Design) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm font-medium">
        <a
          href={"/studio?template=" + d.index}
          className="inline-flex items-center gap-1 text-primary hover:underline"
        >
          Add to Studio <ArrowUpRight size={16} />
        </a>
        <button
          className="inline-flex items-center gap-2 hover:underline"
          onClick={() => download(d)}
        >
          <Download size={15} />
          Download ZIP
        </button>
      </div>
    );
  }
  return (
    <div className="w-full space-y-6">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">
          Page Templates
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Add an editable page to a Studio project or download a standalone
          Next.js site.
        </p>
      </header>
      <div className="flex flex-wrap gap-2">
        {["All", ...new Set(templates.map((d) => d.kind))].map((k) => (
          <button
            key={k}
            aria-pressed={kind === k}
            onClick={() => filter(k)}
            className="rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-muted aria-pressed:bg-foreground aria-pressed:text-background"
          >
            {k}
          </button>
        ))}
      </div>
      {error && <p role="alert">{error}</p>}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,330px),1fr))] gap-5">
        {templates
          .filter((d) => kind === "All" || d.kind === kind)
          .map((d) => (
            <article
              key={d.index}
              className="overflow-hidden rounded-2xl border border-border"
            >
              <button
                aria-label={"Preview " + d.name}
                className="group relative block aspect-[4/3] w-full overflow-hidden text-left"
                onClick={() => {
                  select(d);
                  dialog.current?.showModal();
                }}
              >
                <iframe
                  loading="lazy"
                  title={d.name}
                  sandbox=""
                  tabIndex={-1}
                  className="pointer-events-none absolute inset-0 h-[300%] w-[300%] origin-top-left scale-[.333333] border-0 motion-safe:transition-transform group-hover:scale-[.34]"
                  srcDoc={renderDesign(d).html.replace(
                    "body{margin:0}",
                    "body{margin:0;overflow:hidden}",
                  )}
                />
                <span className="absolute right-3 top-3 rounded-full bg-white p-2 text-black shadow-sm">
                  <Maximize2 size={15} />
                </span>
              </button>
              <div className="space-y-4 p-5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-semibold">{d.name}</h2>
                  <span className="text-sm text-muted-foreground">
                    {d.kind}
                  </span>
                </div>
                {actions(d)}
              </div>
            </article>
          ))}
      </div>
      <dialog
        ref={dialog}
        className="fixed inset-0 m-auto w-[min(94vw,1200px)] rounded-2xl bg-background text-foreground backdrop:bg-black/60"
      >
        {preview && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-4 p-4">
              <strong>{preview.name}</strong>
              <div className="grow px-4">{actions(preview)}</div>
              <button
                aria-label="Close preview"
                onClick={() => dialog.current?.close()}
              >
                <X />
              </button>
            </div>
            <iframe
              className="h-[75dvh] w-full border-0"
              sandbox=""
              title={preview.name + " full preview"}
              srcDoc={renderDesign(preview).html}
            />
          </>
        )}
      </dialog>
    </div>
  );
}
