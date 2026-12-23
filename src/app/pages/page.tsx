import { getGlobalsCssSource } from "@/registry/source-loader";
import { PageLibrary } from "./page-library";
export const metadata = { title: "Page Templates" };
export default async function Page() {
  return <PageLibrary css={await getGlobalsCssSource()} />;
}
