import type { Metadata } from "next";
import { CopyButton } from "@/components/showcase/copy-button";
import { IconGallery } from "@/components/showcase/icon-gallery";

export const metadata: Metadata = {
  title: "Icons",
  description:
    "Searchable Lucide React icon gallery categorized for UI actions, WhatsApp/contact, navigation, shop/food, and auth.",
};

const example = `import { MessageCircle } from "lucide-react";

<MessageCircle className="h-4 w-4" aria-hidden="true" />`;

export default function IconsPage() {
  return (
    <div className="w-full min-w-0 space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Icons
        </h1>
        <span className="text-sm text-muted-foreground">
          Select an icon to copy JSX
        </span>
      </div>
      <IconGallery />
      <details className="border-t border-border pt-4 text-sm">
        <summary className="w-fit cursor-pointer font-medium">
          Lucide setup
        </summary>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <code>npm install lucide-react</code>
          <CopyButton value="npm install lucide-react" label="Copy command" />
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <pre className="overflow-auto text-xs leading-6">
            <code>{example}</code>
          </pre>
          <CopyButton value={example} label="Copy example" />
        </div>
      </details>
    </div>
  );
}
