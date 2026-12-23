import type { Metadata } from "next";
import { TemplateBrowser } from "@/components/showcase/template-browser";
import { getItemsByCategory } from "@/registry";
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
  return (
    <div className="w-full min-w-0 space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">
        Website Templates
      </h1>
      <TemplateBrowser
        items={templateItems}
        sourceMap={sourceMap}
        manifestMap={manifestMap}
        bundleMap={bundleMap}
      />
    </div>
  );
}
