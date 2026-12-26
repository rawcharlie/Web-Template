import { readDirection } from "@/studio/directions";
import { catalog } from "@/studio/catalog";
import { example, registryItem } from "@/studio/generate";
import { library } from "@/studio/model";
export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const id = (await params).slug.replace(/\.json$/, "");
  if (!Object.hasOwn(library, id))
    return Response.json({ error: "Unknown component" }, { status: 404 });
  const { files, css } = await catalog();
  const { code } = example(
    {
      id,
      uid: "example",
      props: {},
      space: 0,
      hidden: false,
      anchor: "",
    },
    undefined,
    false,
    readDirection(new URL(request.url).searchParams.get("style")),
  );
  return Response.json(registryItem(id, files, css, code));
}
