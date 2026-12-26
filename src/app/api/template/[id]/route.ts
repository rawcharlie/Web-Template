import { getItemsByCategory } from "@/registry";
import {
  getTemplateBundleMap,
  getCopyManifestMap,
} from "@/registry/source-loader";

export async function GET(
  _: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const item = getItemsByCategory("templates").find((t) => t.id === id);
  if (!item)
    return Response.json({ error: "Unknown template" }, { status: 404 });
  const manifest = await getCopyManifestMap([item]);
  const files = (await getTemplateBundleMap([item], manifest))[id];
  return Response.json(files);
}
