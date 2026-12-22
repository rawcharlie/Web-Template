import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/showcase/breadcrumbs";
import { CopyButton } from "@/components/showcase/copy-button";
import { IconGallery } from "@/components/showcase/icon-gallery";

export const metadata: Metadata = {
  title: "Icons",
  description:
    "Searchable Lucide React icon gallery categorized for UI actions, WhatsApp/contact, navigation, shop/food, and auth.",
};

const ICON_USAGE_EXAMPLE = `import { MessageCircle, ShoppingBag, ShieldCheck } from "lucide-react";

<Button variant="success" leftIcon={<MessageCircle className="h-4 w-4" />}>
  Chat on WhatsApp
</Button>`;

export default function IconsPage() {
  return (
    <div className="flex flex-col gap-10">
      <div className="space-y-4">
        <Breadcrumbs
          items={[{ label: "Overview", href: "/" }, { label: "Icons" }]}
        />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Icons (Lucide React)
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              Browse curated icons by category or keyword (such as{" "}
              <code className="font-mono">whatsapp</code>,{" "}
              <code className="font-mono">cart</code>, or{" "}
              <code className="font-mono">lock</code>) and click any tile to
              copy its JSX.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5">
            <code className="font-mono text-xs text-foreground">
              npm install lucide-react
            </code>
            <CopyButton value="npm install lucide-react" label="Copy" copiedLabel="Copied" />
          </div>
        </div>
      </div>

      <IconGallery />

      <section aria-labelledby="icon-usage-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2
            id="icon-usage-heading"
            className="text-lg font-semibold tracking-tight text-foreground"
          >
            Usage in React / Next.js
          </h2>
          <CopyButton
            value={ICON_USAGE_EXAMPLE}
            label="Copy example"
            copiedLabel="Copied"
          />
        </div>
        <pre className="overflow-x-auto rounded-xl border border-border bg-surface-elevated p-4 font-mono text-xs leading-6 text-foreground shadow-sm">
          <code>{ICON_USAGE_EXAMPLE}</code>
        </pre>
      </section>
    </div>
  );
}
