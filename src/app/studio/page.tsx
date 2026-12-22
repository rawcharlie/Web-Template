import { catalog } from "@/studio/catalog";
import { Studio } from "@/studio/studio";
export const metadata = { title: "Freelance Studio" };
export default async function StudioPage() {
  return <Studio {...await catalog()} />;
}
