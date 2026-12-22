import "server-only";
import {
  getRegistrySourceMap,
  getUtilsTsSource,
  getGlobalsCssSource,
} from "@/registry/source-loader";
import { REGISTRY_ITEMS } from "@/registry";
export async function catalog() {
  const [map, utils, css] = await Promise.all([
    getRegistrySourceMap(),
    getUtilsTsSource(),
    getGlobalsCssSource(),
  ]);
  const files: Record<string, string> = { "src/lib/utils.ts": utils };
  for (const item of REGISTRY_ITEMS) {
    if (map[item.id].startsWith("// Unable"))
      throw Error("Missing " + item.sourcePath);
    files[item.sourcePath] = map[item.id];
  }
  return { files, css };
}
