import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/showcase/breadcrumbs";
import { RegistryExplorer } from "@/components/showcase/registry-explorer";
import { REGISTRY_ITEMS, getItemsByCategory } from "@/registry";
import { getRegistrySourceMap } from "@/registry/source-loader";

export const metadata: Metadata = {
  title: "UI Components",
  description:
    "Browse, preview, inspect source code, and copy reusable UI, form, and feedback components.",
};

export default async function ComponentsPage() {
  const sourceMap = await getRegistrySourceMap(REGISTRY_ITEMS);
  const uiCount = getItemsByCategory("ui").length;
  const formsCount = getItemsByCategory("forms").length;
  const feedbackCount = getItemsByCategory("feedback").length;

  return (
    <div className="flex flex-col gap-8">
      <div className="space-y-4">
        <Breadcrumbs
          items={[{ label: "Overview", href: "/" }, { label: "UI Components" }]}
        />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Component Registry
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              Interactive previews paired with real source code read directly
              from disk. Switch between Preview and Code tabs, filter by
              category, and copy any component straight into your Next.js project.
            </p>
          </div>
          <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted-foreground">
            {uiCount} UI · {formsCount} forms · {feedbackCount} feedback
          </span>
        </div>
      </div>

      <RegistryExplorer
        items={REGISTRY_ITEMS}
        sourceMap={sourceMap}
        initialCategory="all"
      />
    </div>
  );
}
