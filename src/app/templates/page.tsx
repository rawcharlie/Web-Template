import { Gallery } from "@/studio/gallery";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/showcase/breadcrumbs";
import { CategoryNav } from "@/components/showcase/category-nav";
import { TemplateCard } from "@/components/showcase/template-card";
import {
  LIBRARY_CATEGORIES,
  getCategoryCount,
  getItemsByCategory,
} from "@/registry";
import {
  getCopyManifestMap,
  getRegistrySourceMap,
  getTemplateBundleMap,
} from "@/registry/source-loader";

export const metadata: Metadata = {
  title: "Website Templates",
  description:
    "Complete responsive website templates built from reusable sections.",
};

export default async function TemplatesPage() {
  const templateItems = getItemsByCategory("templates");
  const [sourceMap, manifestMap] = await Promise.all([
    getRegistrySourceMap(templateItems),
    getCopyManifestMap(templateItems),
  ]);
  const bundleMap = await getTemplateBundleMap(templateItems, manifestMap);
  const categories = LIBRARY_CATEGORIES.map((entry) => ({
    ...entry,
    count: getCategoryCount(entry.id),
  }));

  return (
    <div className="flex flex-col gap-8">
      <div className="space-y-4">
        <Breadcrumbs
          items={[
            { label: "Overview", href: "/" },
            { label: "Website Templates" },
          ]}
        />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Website Templates
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              Complete multi-section layouts assembled from reusable WebCraft UI
              components and sections. Forms and checkout flows run in
              client-side demo mode with no backend or payment processing
              attached.
            </p>
          </div>
          <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted-foreground">
            {templateItems.length} website kits
          </span>
        </div>
        <CategoryNav
          categories={categories}
          activeId="templates"
          variant="pills"
        />
      </div>

      <Gallery />
      <h2 className="text-2xl font-semibold">Website kits</h2>
      <div className="grid gap-6">
        {templateItems.map((item) => (
          <TemplateCard
            key={item.id}
            item={item}
            sourceCode={
              sourceMap[item.id] ?? `// Unable to read ${item.sourcePath}`
            }
            copyManifest={manifestMap[item.id] ?? [item.sourcePath]}
            bundleFiles={bundleMap[item.id] ?? []}
          />
        ))}
      </div>
    </div>
  );
}
