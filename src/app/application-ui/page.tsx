import { CategoryPageView } from "@/components/showcase/category-page-view";
export const metadata = {
  title: "Application UI",
  description: "Reusable dashboard, workflow and settings blocks.",
};
export default function ApplicationUI() {
  return (
    <CategoryPageView category="sections" title="Application UI" applications />
  );
}
