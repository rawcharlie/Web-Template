import { RegistryExplorer } from "@/components/showcase/registry-explorer";
import { getItemsByCategory, isApplicationBlock } from "@/registry";

interface CategoryPageViewProps {
  title: string;
  applications?: boolean;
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
  applications = false,
  category,
}: CategoryPageViewProps) {
  const items = getItemsByCategory(category).filter(
    (item) =>
      category !== "sections" || isApplicationBlock(item) === applications,
  );
  return (
    <div className="w-full min-w-0 space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">
        {title}
      </h1>
      {applications && (
        <p className="text-sm text-muted-foreground">
          Interactive examples use local demo data. Connect your own data before
          shipping.
        </p>
      )}
      <RegistryExplorer
        items={items}
        initialCategory={category}
        showCategoryFilters={false}
      />
    </div>
  );
}
