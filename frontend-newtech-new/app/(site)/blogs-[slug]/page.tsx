import { notFound } from 'next/navigation';
import BlogContent from '@/components/blog/BlogContent';
import Sidebar from '@/components/blog/Sidebar';
import { getSeoMetadataByPath } from "@/lib/seo";
import { migratedBlogs as blogPosts } from "@/data/legacyContent";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return getSeoMetadataByPath(`/blogs-${slug}`, {
    title: `${slug.replace(/-/g, " ")} | NewTech Steels`,
    description: "Storage tank and silo insights from NewTech Steels.",
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blog = blogPosts.find((post) => post.slug === slug);
  if (!blog) return notFound();

  return (
    <div className="bg-[#0B2545] min-h-screen pt-28 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 mt-10">
          <div className="w-full lg:w-[68%]">
            <BlogContent data={blog} />
          </div>
          <aside className="w-full lg:w-[32%] sticky top-28 h-fit">
            <Sidebar currentBlog={blog} />
          </aside>
        </div>
      </div>
    </div>
  );
}
