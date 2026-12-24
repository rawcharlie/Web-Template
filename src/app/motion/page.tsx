import { CategoryPageView } from "@/components/showcase/category-page-view";

export const metadata = {
  title: "Scroll & Page Transitions",
  description:
    "Viewport reveals, velocity marquees, sticky scroll storytelling, stacked depth cards, and route page transitions.",
};

export default function MotionPage() {
  return (
    <CategoryPageView
      title="Scroll & Page Transitions"
      category="motion"
    />
  );
}
