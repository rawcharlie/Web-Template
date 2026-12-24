import type { Metadata } from "next";
import { CategoryPageView } from "@/components/showcase/category-page-view";

export const metadata: Metadata = {
  title: "Website Sections",
  description:
    "Reusable hero, about, services, features, pricing, testimonials, FAQ, contact, and Application UI sections.",
};

export default function SectionsPage() {
  return <CategoryPageView category="sections" title="Website Sections" />;
}
