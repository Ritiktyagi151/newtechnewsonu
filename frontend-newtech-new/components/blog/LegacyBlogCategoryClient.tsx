"use client";

import BlogCard from "@/components/blog/BlogCard";
import type { blogCards } from "@/data/legacyCards";

export default function LegacyBlogCategoryClient({ category, posts }: { category: string; posts: typeof blogCards }) {
  return (
    <main className="min-h-screen bg-[#0B2545] pt-32 pb-24 relative overflow-hidden text-white">
      <section className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold uppercase tracking-wide mb-12">{category}</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map((post) => (
            <BlogCard key={post._id} blog={post} />
          ))}
        </div>
      </section>
    </main>
  );
}
