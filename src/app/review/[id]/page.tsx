import { ClientReview } from "@/studio/review";
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <ClientReview id={(await params).id} />;
}
