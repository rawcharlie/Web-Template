"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, Code2, Download, ExternalLink, Eye } from "lucide-react";
import { useTemplateDownload } from "./use-template-download";
import { createZipBlob, type ZipFileEntry } from "@/lib/zip";
import { CopyButton } from "@/components/showcase/copy-button";
import { SetupStepsBox } from "@/components/showcase/setup-steps-box";
import {
  ViewportToggle,
  getViewportIframeWidth,
  type ViewportSize,
} from "@/components/showcase/viewport-toggle";
import type { LibraryItemMetadata } from "@/types";

interface TemplateCardProps {
  item: LibraryItemMetadata;
  sourceCode: string;
  copyManifest: string[];
}

type TemplatePanel = "none" | "preview" | "code";

export function TemplateCard({
  item,
  sourceCode,
  copyManifest,
}: TemplateCardProps) {
  const [panel, setPanel] = useState<TemplatePanel>("none");
  const [viewport, setViewport] = useState<ViewportSize>("desktop");
  const [downloaded, setDownloaded] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const togglePanel = (next: TemplatePanel) => {
    setPanel((prev) => (prev === next ? "none" : next));
  };

  const { download, busy, error } = useTemplateDownload(item.id);
  const handleDownloadZip = (bundleFiles: ZipFileEntry[]) => {
    const blob = createZipBlob(bundleFiles);
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `webcraft-${item.id}.zip`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setDownloaded(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setDownloaded(false), 2000);
  };

  const manifestText = copyManifest.join("\n");

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <h2 className="text-base font-semibold tracking-tight text-foreground">
          {item.name}
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => togglePanel("preview")}
            aria-expanded={panel === "preview"}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            {panel === "preview" ? "Hide Preview" : "Preview"}
          </button>
          <button
            type="button"
            onClick={() => togglePanel("code")}
            aria-expanded={panel === "code"}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            {panel === "code" ? "Hide Code" : "Code"}
          </button>
          <button
            type="button"
            disabled={busy}
            aria-busy={busy}
            onClick={() => download(handleDownloadZip)}
            aria-live="polite"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {busy ? (
              "Preparing…"
            ) : error ? (
              error
            ) : downloaded ? (
              <>
                <Check
                  className="h-3.5 w-3.5 text-success"
                  aria-hidden="true"
                />
                Downloaded
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download ZIP
              </>
            )}
          </button>
        </div>
      </div>

      {panel === "preview" && (
        <div className="space-y-3 border-t border-border bg-surface p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href={`/templates/preview/${item.id}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-xs font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Full Preview
            </Link>
            <ViewportToggle value={viewport} onChange={setViewport} />
          </div>
          <div className="overflow-x-auto rounded-xl border border-border bg-background p-2">
            <iframe
              src={`/templates/preview/${item.id}?embed=1`}
              title={`${item.name} responsive preview`}
              style={{ width: getViewportIframeWidth(viewport) }}
              className="mx-auto block h-[600px] max-w-full rounded-lg border border-border bg-background shadow-sm"
            />
          </div>
        </div>
      )}

      {panel === "code" && (
        <div className="space-y-3 border-t border-border bg-surface p-5">
          <details className="space-y-3 text-sm">
            <summary className="w-fit cursor-pointer font-medium">
              Required files ({copyManifest.length})
            </summary>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-muted-foreground">
                Include the theme tokens from <code>src/app/globals.css</code>{" "}
                and install {item.dependencies.join(", ")}.
              </p>
              <CopyButton
                value={manifestText}
                label="Copy file list"
                copiedLabel="Copied"
              />
            </div>
            <ul className="grid gap-1.5 rounded-lg border border-border bg-surface-elevated p-3.5 sm:grid-cols-2">
              {copyManifest.map((filePath) => (
                <li
                  key={filePath}
                  className="truncate font-mono text-xs text-foreground"
                  title={filePath}
                >
                  {filePath}
                </li>
              ))}
            </ul>
          </details>
          <SetupStepsBox steps={item.setupSteps} />
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-foreground">
                Usage example
              </span>
              <CopyButton
                value={item.usageExample}
                label="Copy usage"
                copiedLabel="Copied"
              />
            </div>
            <pre className="overflow-x-auto rounded-lg border border-border bg-surface-elevated p-3.5 font-mono text-xs leading-6 text-foreground">
              <code>{item.usageExample}</code>
            </pre>
          </div>
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <code className="break-all font-mono text-xs text-muted-foreground">
                {item.sourcePath}
              </code>
              <CopyButton
                value={sourceCode}
                label="Copy source"
                copiedLabel="Copied"
              />
            </div>
            <pre className="max-h-96 overflow-auto rounded-lg border border-border bg-surface-elevated p-3.5 font-mono text-xs leading-6 text-foreground">
              <code>{sourceCode}</code>
            </pre>
          </div>
        </div>
      )}
    </article>
  );
}
