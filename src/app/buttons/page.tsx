import type { Metadata } from "next";
import { ArrowRight, Download, MessageCircle, Plus, Sparkles, Trash2 } from "lucide-react";
import { Breadcrumbs } from "@/components/showcase/breadcrumbs";
import { ButtonPlayground } from "@/components/showcase/button-playground";
import { CopyButton } from "@/components/showcase/copy-button";
import { Button } from "@/components/ui/button";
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
    sourceMap.button ?? "// Source unavailable for src/components/ui/button.tsx";

  return (
    <div className="flex flex-col gap-10">
      <div className="space-y-4">
        <Breadcrumbs
          items={[{ label: "Overview", href: "/" }, { label: "Buttons" }]}
        />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Buttons
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              Accessible buttons with 9 semantic variants, 8 sizes, pill and
              full-width modifiers, loading spinners, and left/right icon slots.
            </p>
          </div>
          <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted-foreground">
            9 variants · 8 sizes
          </span>
        </div>
      </div>

      <ButtonPlayground />

      <section aria-labelledby="variants-heading" className="space-y-4">
        <h2
          id="variants-heading"
          className="text-xl font-semibold tracking-tight text-foreground"
        >
          All variants
        </h2>
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-surface-elevated p-6 shadow-sm">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="soft">Soft</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="success">Success</Button>
          <Button variant="warning">Warning</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="link">Link</Button>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="sizes-heading" className="space-y-4">
          <h2
            id="sizes-heading"
            className="text-xl font-semibold tracking-tight text-foreground"
          >
            All sizes &amp; icon buttons
          </h2>
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-surface-elevated p-6 shadow-sm">
            <Button size="xs">Extra Small</Button>
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
            <Button size="xl">Extra Large</Button>
            <Button size="icon-sm" variant="outline" aria-label="Compact add">
              <Plus className="h-3.5 w-3.5" />
            </Button>
            <Button size="icon" variant="outline" aria-label="Add">
              <Plus className="h-4 w-4" />
            </Button>
            <Button size="icon-lg" variant="soft" aria-label="Generate">
              <Sparkles className="h-5 w-5" />
            </Button>
          </div>
        </section>

        <section aria-labelledby="states-heading" className="space-y-4">
          <h2
            id="states-heading"
            className="text-xl font-semibold tracking-tight text-foreground"
          >
            Pills, icons &amp; states
          </h2>
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-surface-elevated p-6 shadow-sm">
            <Button pill variant="primary" leftIcon={<Sparkles className="h-4 w-4" />}>
              Pill Primary
            </Button>
            <Button pill variant="success" leftIcon={<MessageCircle className="h-4 w-4" />}>
              WhatsApp Chat
            </Button>
            <Button variant="outline" leftIcon={<Download className="h-4 w-4" />}>
              Download .zip
            </Button>
            <Button variant="secondary" rightIcon={<ArrowRight className="h-4 w-4" />}>
              Continue
            </Button>
            <Button variant="danger" leftIcon={<Trash2 className="h-4 w-4" />}>
              Delete
            </Button>
            <Button loading>Saving...</Button>
            <Button disabled>Disabled</Button>
          </div>
        </section>
      </div>

      <section aria-labelledby="button-source-heading" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="button-source-heading"
              className="text-xl font-semibold tracking-tight text-foreground"
            >
              Component source
            </h2>
            <p className="text-xs text-muted-foreground">
              Copy <code className="font-mono">src/components/ui/button.tsx</code> into your Next.js project.
            </p>
          </div>
          <CopyButton value={buttonSource} label="Copy source" copiedLabel="Copied" />
        </div>
        <pre className="max-h-96 overflow-auto rounded-xl border border-border bg-surface-elevated p-4 font-mono text-xs leading-6 text-foreground shadow-sm">
          <code>{buttonSource}</code>
        </pre>
      </section>
    </div>
  );
}
