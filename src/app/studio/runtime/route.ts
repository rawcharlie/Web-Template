import { build } from "esbuild";
import { catalog } from "@/studio/catalog";
let bundle: Promise<string> | undefined;
async function compile() {
  const { files } = await catalog();
  const icons = new Set([
    "Plus",
    "Heart",
    "Star",
    "Menu",
    "Ellipsis",
    "EllipsisVertical",
    "MoreHorizontal",
    "MoreVertical",
    "X",
    "Check",
    "ArrowRight",
    "Phone",
    "Mail",
  ]);
  for (const s of Object.values(files)) {
    for (const m of s.matchAll(
      /import\s*\{([^{}]+)\}\s*from\s*"lucide-react"/g,
    ))
      for (const part of m[1].split(","))
        if (part.trim() && !part.trim().startsWith("type "))
          icons.add(part.trim().split(" ")[0]);
  }
  const out = await build({
    stdin: {
      resolveDir: process.cwd(),
      contents: `
import React from "react"
import * as jsx from "react/jsx-runtime"
import {createRoot} from "react-dom/client"
import * as motion from "motion/react"
import {clsx} from "clsx"
import {twMerge} from "tailwind-merge"
import {${[...icons].join(",")}} from "lucide-react"
window.modules={react:React,"react/jsx-runtime":jsx,"lucide-react":{${[...icons].join(",")}},"next/link":({children,...props})=>React.createElement("a",props,children),"motion/react":motion,clsx:{clsx},"tailwind-merge":{twMerge}}
window.mount=Component=>createRoot(document.getElementById("page")).render(React.createElement(Component))
`,
    },
    bundle: true,
    minify: true,
    write: false,
    platform: "browser",
    define: { "process.env.NODE_ENV": '"production"' },
  });
  return out.outputFiles[0].text;
}
export async function GET() {
  bundle ??= compile().catch((e) => {
    bundle = undefined;
    throw e;
  });
  return new Response(await bundle, {
    headers: {
      "content-type": "text/javascript",
      "Cache-Control": "private, max-age=300",
    },
  });
}
