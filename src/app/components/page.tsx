import type { Metadata } from "next";
import { RegistryExplorer } from "@/components/showcase/registry-explorer";
import { REGISTRY_ITEMS } from "@/registry";

export const metadata: Metadata = {
  title: "UI Components",
  description:
    "Browse, preview, inspect source code, and copy reusable UI, form, and feedback components.",
};

export default async function ComponentsPage() {
  const components = REGISTRY_ITEMS.filter(({ category }) =>
    ["ui", "feedback", "forms", "navigation"].includes(category),
  );

  return (
    <div className="w-full min-w-0 space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">
        UI Components
      </h1>
      <RegistryExplorer items={components} initialCategory="ui" />
    </div>
  );
}
