import type { Metadata } from "next";
import { CategoryPageView } from "@/components/showcase/category-page-view";

export const metadata: Metadata = {
  title: "Forms",
  description: "Accessible form inputs and controls in WebCraft UI.",
};

export default function FormsPage() {
  return <CategoryPageView category="forms" title="Forms" />;
}
