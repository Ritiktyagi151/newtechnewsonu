import BlogsPageClient from "@/components/blog/BlogsPageClient";
import { getSeoMetadataByPath } from "@/lib/seo";

export async function generateMetadata() {
  return getSeoMetadataByPath("/blogs", {
    title: "Blog | NewTech Steels",
    description: "News and information about NewTech Steels storage tanks and silos.",
  });
}

export default function BlogsPage() {
  return <BlogsPageClient />;
}
