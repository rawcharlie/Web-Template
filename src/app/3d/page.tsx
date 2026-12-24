import { CategoryPageView } from "@/components/showcase/category-page-view";

export const metadata = {
  title: "3D & WebGL Components",
  description:
    "GLSL fragment shaders, interactive 3D particle globes, wireframe polyhedra, and procedural terrain meshes.",
};

export default function ThreePage() {
  return (
    <CategoryPageView title="3D & WebGL Components" category="3d" />
  );
}
