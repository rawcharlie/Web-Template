import { Playground } from "./playground";
import { supportsPlayground } from "@/studio/playground";

export const metadata = { title: "Component Playground" };

export default async function PlaygroundPage({
  searchParams,
}: {
  searchParams: Promise<{ item?: string }>;
}) {
  const { item = "" } = await searchParams;
  const id = supportsPlayground(item) ? item : "animated-counter";
  return <Playground key={id} id={id} />;
}
