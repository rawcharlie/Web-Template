import { RegistryExplorer } from "@/components/showcase/registry-explorer";
import { getItemsByCategory } from "@/registry";
import { getRegistrySourceMap } from "@/registry/source-loader";

interface CategoryPageViewProps {
  title: string;
  category:
    | "forms"
    | "navigation"
    | "sections"
    | "text"
    | "backgrounds"
    | "interactive"
    | "effects"
    | "galleries"
    | "motion"
    | "3d";
}

export async function CategoryPageView({
  title,
  category,
}: CategoryPageViewProps) {
  const items = getItemsByCategory(category);
  const sourceMap = await getRegistrySourceMap(items);
  return (
    <div className="w-full min-w-0 space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">
        {title}
      </h1>
      <RegistryExplorer
        items={items}
        sourceMap={sourceMap}
        initialCategory={category}
        showCategoryFilters={false}
      />
    </div>
  );
}
