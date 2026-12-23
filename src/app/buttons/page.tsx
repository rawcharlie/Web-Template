import type { Metadata } from "next";
import { ButtonPlayground } from "@/components/showcase/button-playground";
import { CopyButton } from "@/components/showcase/copy-button";
import { getRegistrySourceMap } from "@/registry/source-loader";
import { REGISTRY_ITEMS } from "@/registry";

export const metadata: Metadata = {
  title: "Buttons",
  description:
    "Explore all Button variants, sizes, pill shapes, icon combinations, loading states, and copy-ready source code.",
};

export default async function ButtonsPage() {
  const buttonEntry = REGISTRY_ITEMS.find((item) => item.id === "button");
  const sourceMap = buttonEntry
    ? await getRegistrySourceMap([buttonEntry])
    : {};
  const buttonSource =
    sourceMap.button ??
    "// Source unavailable for src/components/ui/button.tsx";

  return (
    <div className="w-full min-w-0 space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">
        Buttons
      </h1>
      <ButtonPlayground />
      <details className="border-t border-border pt-4 text-sm">
        <summary className="w-fit cursor-pointer font-medium">
          Component source
        </summary>
        <div className="my-3 flex flex-wrap items-center justify-between gap-2">
          <code className="text-xs text-muted-foreground">
            src/components/ui/button.tsx
          </code>
          <CopyButton value={buttonSource} label="Copy source" />
        </div>
        <pre className="max-h-96 overflow-auto rounded-xl border border-border bg-surface-elevated p-4 text-xs leading-6">
          <code>{buttonSource}</code>
        </pre>
      </details>
    </div>
  );
}
