import type { Metadata } from "next";
import { routeDatabase } from "@/lib/routeDatabase";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cleanSlug = decodeURIComponent(slug).toLowerCase().trim();
  const route = routeDatabase[cleanSlug];

  if (!route) {
    return {
      title: "Route Not Found",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: route.title,
    description: route.desc,
  };
}

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}