import "server-only";
import {
  getRegistrySourceMap,
  getUtilsTsSource,
  getGlobalsCssSource,
} from "@/registry/source-loader";
import { library } from "./model";
export async function catalog() {
  const [map, utils, css] = await Promise.all([
    getRegistrySourceMap(Object.values(library)),
    getUtilsTsSource(),
    getGlobalsCssSource(),
  ]);
  const files: Record<string, string> = { "src/lib/utils.ts": utils };
  for (const item of Object.values(library)) {
    if (map[item.id].startsWith("// Unable"))
      throw Error("Missing " + item.sourcePath);
    files[item.sourcePath] = map[item.id];
  }
  return { files, css };
}
