import { notFound, permanentRedirect } from "next/navigation";

import { frontendProductLinks } from "@/data/legacyCards";
import { migratedProducts } from "@/data/legacyContent";

type RouteParams = {
  slug: string;
};

export default async function ProductSlugPage({ params }: { params: Promise<RouteParams> }) {
  const { slug } = await params;
  const path = migratedProducts.find((product) => product.slug === slug)?.url
    ?? (Object.hasOwn(frontendProductLinks, slug) ? frontendProductLinks[slug] : undefined);
  if (!path) return notFound();
  permanentRedirect(path);
}
