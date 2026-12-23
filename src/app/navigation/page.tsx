import type { Metadata } from "next";
import { CategoryPageView } from "@/components/showcase/category-page-view";

export const metadata: Metadata = {
  title: "Navigation",
  description: "Reusable navbars, drawers, breadcrumbs, pagination, and footers.",
};

export default function NavigationPage() {
  return <CategoryPageView category="navigation" title="Navigation" />;
}
