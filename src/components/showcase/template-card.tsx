"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, Code2, Download, ExternalLink, Eye, FolderGit2, Package } from "lucide-react";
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
  bundleFiles: ZipFileEntry[];
}

type TemplatePanel = "none" | "preview" | "code" | "files";

export function TemplateCard({
  item,
  sourceCode,
  copyManifest,
  bundleFiles,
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

  const handleDownloadZip = () => {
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
      <div className="flex flex-col gap-5 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                {item.name}
              </h2>
              <span className="inline-flex items-center rounded-full border border-border bg-primary-muted px-2.5 py-0.5 text-xs font-medium text-primary">
                Demo Template
              </span>
            </div>
            <p className="text-sm leading-6 text-muted-foreground">
              {item.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => togglePanel("preview")}
              aria-expanded={panel === "preview"}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              {panel === "preview" ? "Hide Preview" : "Live Preview"}
            </button>
            <Link
              href={`/templates/preview/${item.id}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-xs font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Full Preview
            </Link>
            <button
              type="button"
              onClick={() => togglePanel("files")}
              aria-expanded={panel === "files"}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
              Files ({copyManifest.length})
            </button>
            <button
              type="button"
              onClick={() => togglePanel("code")}
              aria-expanded={panel === "code"}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              {panel === "code" ? "Hide Code" : "View Code"}
            </button>
            <button
              type="button"
              onClick={handleDownloadZip}
              aria-live="polite"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {downloaded ? (
                <>
                  <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                  Downloaded
                </>
              ) : (
                <>
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download .zip
                </>
              )}
            </button>
            <CopyButton value={sourceCode} label="Copy" copiedLabel="Copied" />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center gap-2">
            <code className="rounded bg-muted px-2 py-0.5 font-mono text-foreground">
              {item.sourcePath}
            </code>
            <span className="inline-flex items-center gap-1">
              <Package className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-mono">{item.dependencies.join(", ")}</span>
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-muted px-2 py-0.5 font-mono text-[11px]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {panel === "preview" && (
        <div className="space-y-3 border-t border-border bg-surface p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              True iframe viewport:{" "}
              <code className="font-mono text-foreground">
                {getViewportIframeWidth(viewport)}
              </code>
            </p>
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

      {panel === "files" && (
        <div className="space-y-3 border-t border-border bg-surface p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-xs font-semibold text-foreground">
                Production copy checklist ({copyManifest.length} local files)
              </h3>
              <p className="mt-0.5 text-xs text-muted-foreground">
                All local <code className="font-mono">@/</code> imports traced automatically. Copy these files plus{" "}
                <code className="font-mono">src/app/globals.css</code> tokens into your target project.
              </p>
            </div>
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
        </div>
      )}

      {panel === "code" && (
        <div className="space-y-3 border-t border-border bg-surface p-5">
          <SetupStepsBox steps={item.setupSteps} />
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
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
            <div className="flex items-center justify-between">
              <code className="font-mono text-xs text-muted-foreground">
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
