"use client";

import { useId, useState, useSyncExternalStore, type ReactNode } from "react";
import { Code2, Eye, FileCode2, Monitor, Moon, Package, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { CopyButton } from "@/components/showcase/copy-button";
import { SetupStepsBox } from "@/components/showcase/setup-steps-box";
import {
  ViewportToggle,
  getViewportFrameClass,
  type ViewportSize,
} from "@/components/showcase/viewport-toggle";
import type { LibraryItemMetadata } from "@/types";

interface RegistryPreviewCardProps {
  item: LibraryItemMetadata;
  sourceCode: string;
  preview: ReactNode;
  className?: string;
}

type CardTab = "preview" | "code";
type PreviewTheme = "system" | "light" | "dark";

function subscribePrefersDark(callback: () => void) {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getPrefersDarkSnapshot() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function RegistryPreviewCard({
  item,
  sourceCode,
  preview,
  className,
}: RegistryPreviewCardProps) {
  const baseId = useId();
  const [activeTab, setActiveTab] = useState<CardTab>("preview");
  const [viewport, setViewport] = useState<ViewportSize>("desktop");
  const [previewTheme, setPreviewTheme] = useState<PreviewTheme>("system");
  const systemIsDark = useSyncExternalStore(
    subscribePrefersDark,
    getPrefersDarkSnapshot,
    () => false
  );

  const previewTabId = `${baseId}-preview-tab`;
  const codeTabId = `${baseId}-code-tab`;
  const previewPanelId = `${baseId}-preview-panel`;
  const codePanelId = `${baseId}-code-panel`;

  const resolvedThemeClass =
    previewTheme === "dark"
      ? "dark"
      : previewTheme === "light"
        ? "light"
        : systemIsDark
          ? "dark"
          : "light";

  return (
    <article
      className={cn(
        "flex flex-col overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-sm",
        className
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-5 py-4">
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base font-semibold text-foreground">
              {item.name}
            </h3>
            <span className="inline-flex items-center rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-medium capitalize text-muted-foreground">
              {item.category}
            </span>
          </div>
          <p className="text-sm leading-6 text-muted-foreground">
            {item.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {activeTab === "preview" && (
            <>
              <div
                role="group"
                aria-label={`${item.name} container theme`}
                className="inline-flex items-center rounded-lg border border-border bg-muted p-0.5"
              >
                {(
                  [
                    { value: "system", label: "System theme", Icon: Monitor },
                    { value: "light", label: "Light container", Icon: Sun },
                    { value: "dark", label: "Dark container", Icon: Moon },
                  ] as const
                ).map(({ value, label, Icon }) => (
                  <button
                    key={value}
                    type="button"
                    aria-label={label}
                    aria-pressed={previewTheme === value}
                    title={label}
                    onClick={() => setPreviewTheme(value)}
                    className={cn(
                      "inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      previewTheme === value
                        ? "bg-surface-elevated text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ))}
              </div>
              <ViewportToggle value={viewport} onChange={setViewport} />
            </>
          )}
          <div
            role="tablist"
            aria-label={`${item.name} view`}
            className="inline-flex items-center rounded-lg border border-border bg-muted p-0.5"
          >
            <button
              id={previewTabId}
              type="button"
              role="tab"
              aria-selected={activeTab === "preview"}
              aria-controls={previewPanelId}
              onClick={() => setActiveTab("preview")}
              className={cn(
                "inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                activeTab === "preview"
                  ? "bg-surface-elevated text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              Preview
            </button>
            <button
              id={codeTabId}
              type="button"
              role="tab"
              aria-selected={activeTab === "code"}
              aria-controls={codePanelId}
              onClick={() => setActiveTab("code")}
              className={cn(
                "inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                activeTab === "code"
                  ? "bg-surface-elevated text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              Code
            </button>
          </div>

          <CopyButton value={sourceCode} label="Copy" copiedLabel="Copied" />
        </div>
      </div>

      {activeTab === "preview" ? (
        <div
          id={previewPanelId}
          role="tabpanel"
          aria-labelledby={previewTabId}
          data-theme={previewTheme}
          className={cn(
            "overflow-x-auto bg-surface text-foreground transition-colors",
            resolvedThemeClass,
            viewport === "mobile" ? "p-3 sm:p-6" : "p-4 sm:p-6"
          )}
        >
          <div
            className={cn(
              "flex min-h-40 min-w-0 items-center justify-center transition-all",
              viewport !== "desktop" &&
                (viewport === "mobile" ? "bg-background p-2.5" : "bg-background p-4"),
              getViewportFrameClass(viewport)
            )}
          >
            {preview}
          </div>
          {viewport !== "desktop" && (
            <p className="mt-3 text-center font-mono text-[11px] text-muted-foreground">
              Constrained preview width:{" "}
              {viewport === "mobile" ? "390px" : "768px"} (no CSS scale transform)
            </p>
          )}
        </div>
      ) : (
        <div
          id={codePanelId}
          role="tabpanel"
          aria-labelledby={codeTabId}
          className="divide-y divide-border bg-surface"
        >
          {item.setupSteps && item.setupSteps.length > 0 && (
            <div className="p-4">
              <SetupStepsBox steps={item.setupSteps} />
            </div>
          )}
          <div className="space-y-2 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground">
                <FileCode2 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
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

          <div className="space-y-2 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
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

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-3">
        <div className="flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          <Package className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="font-mono">{item.dependencies.join(", ")}</span>
        </div>
      </div>
    </article>
  );
}
