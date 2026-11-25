import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductListingClient from "@/components/products/ProductListingClient";
import { getSeoMetadataByPath } from "@/lib/seo";
import { migratedCategories as productCategories, migratedProducts as products } from "@/data/legacyContent";

type CategoryRouteParam = {
  category: string;
};

export async function generateMetadata({ params }: { params: Promise<CategoryRouteParam> }): Promise<Metadata> {
  const resolvedParams = await params;
  const fullSlug = `products-${resolvedParams.category}`;

  return getSeoMetadataByPath(`/${fullSlug}`, {
    title: "Storage Tanks & Silos | NewTech Steels",
    description: "Explore engineered storage tanks and silos from NewTech Steels.",
  });
}

export default async function CategoryListingPage({ params }: { params: Promise<CategoryRouteParam> }) {
  const resolvedParams = await params;
  const category = productCategories.find((item) => item.slug === resolvedParams.category);
  if (!category) return notFound();
  const categoryProducts = products.filter((item) => item.slug === category.slug);
  return <ProductListingClient categorySlug={category.slug} initialProducts={categoryProducts} category={{ name: category.name, image: category.image }} />;
}
