import { notFound } from "next/navigation";
import ResourcePage from "@/components/dashboard/ResourcePage";
import { getResource, getResources } from "@/lib/resources";

export const dynamicParams = false;

export function generateStaticParams() {
  return getResources("devoirs").map((r) => ({ slug: r.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const resource = getResource("devoirs", slug);
  if (!resource) notFound();
  return <ResourcePage type="devoirs" resource={resource} />;
}
