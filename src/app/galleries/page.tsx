import { CategoryPageView } from "@/components/showcase/category-page-view";

export const metadata = {
  title: "Image Effects & Galleries",
  description:
    "Masonry grids, 3D dome carousels, pointer image trails, parallax columns, magnifying loupes, and pixel transitions.",
};

export default function GalleriesPage() {
  return (
    <CategoryPageView
      title="Image Effects & Galleries"
      category="galleries"
    />
  );
}
