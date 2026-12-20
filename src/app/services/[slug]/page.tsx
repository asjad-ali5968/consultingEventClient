import { notFound } from "next/navigation";
import ServiceDetail from "./service-detail";

const serviceSlugs = ["balloons", "scented-candles", "cakes"] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = serviceSlugs.find((value) => value === slug);
  if (!service) notFound();
  return <ServiceDetail key={service} slug={service} />;
}
