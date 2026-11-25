"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { blogCategories, blogCards as blogPosts } from "@/data/legacyCards";

type SidebarBlog = {
  _id: string;
  slug?: string;
  url?: string;
  title: string;
  image?: string;
  customDate?: string;
  createdAt?: string;
};

export default function Sidebar({ currentBlog }: { currentBlog: SidebarBlog | null }) {
  const currentId = currentBlog?._id || "";
  const recentPosts: SidebarBlog[] = blogPosts.filter((post) => post._id !== currentId).slice(0, 3);


  return (
    <div className="sticky top-28 space-y-10">
      <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-[2rem] backdrop-blur-md">
        <h2 className="text-white font-bold mb-4 flex items-center gap-2 text-sm uppercase tracking-widest">
          <span className="w-2 h-2 bg-blue-500 rounded-full"></span> Search Insights
        </h2>
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search blogs..." 
            className="w-full bg-[#0B2545]/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-blue-500/50 transition-all font-medium" 
          />
        </div>
      </div>

      <div className="bg-zinc-900/50 border border-white/5 p-8 rounded-[2.5rem] backdrop-blur-md">
        <h2 className="text-white font-black uppercase tracking-widest text-sm mb-6 border-b border-white/5 pb-4">
          Recent Articles
        </h2>
        <div className="space-y-6">
          {recentPosts.map((post) => {
            const postIdentifier = post.slug || post._id;
            const postImage = post.image;
            const displayDate = post.customDate || post.createdAt;
            
            return (
              <motion.div key={post._id} whileHover={{ x: 5 }} className="group">
                <Link href={post.url || `/${postIdentifier}/`} className="flex gap-4 items-center">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-zinc-800 flex-shrink-0 border border-white/5 shadow-inner">
                    <img src={postImage} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={post.title} />
                  </div>
                  <div>
                    <h3 className="text-gray-200 text-sm font-bold group-hover:text-blue-500 transition-colors line-clamp-2 leading-snug">
                      {post.title}
                    </h3>
                    <span className="text-[10px] text-gray-500 uppercase mt-1 block tracking-tighter">
                      {displayDate ? new Date(displayDate).toLocaleDateString() : ""}
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="bg-zinc-900/50 border border-white/5 p-8 rounded-[2.5rem] backdrop-blur-md relative overflow-hidden">
        <h2 className="text-white font-black uppercase tracking-widest text-sm mb-6 border-b border-white/5 pb-4">
          Categories
        </h2>
        <div className="flex flex-wrap gap-3">
          {blogCategories.map(({ url, name }) => (
            <Link 
              key={url} 
              href={url}
              className="px-4 py-2 bg-white/5 border border-white/5 rounded-full text-xs text-gray-400 hover:bg-blue-500 hover:text-black hover:border-blue-500 transition-all font-bold"
            >
              {name}
            </Link>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-8 rounded-[2.5rem] text-black shadow-xl">
        <h2 className="font-black text-2xl mb-2 italic tracking-tighter">Need Help?</h2>
        <p className="text-sm font-medium opacity-90 mb-6 leading-tight">Contact our team for customised storage tank and silo solutions.</p>
        <button className="w-full bg-[#0B2545] text-white py-3.5 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-[1.02] transition-transform shadow-xl">
          Get Quote
        </button>
      </div>
    </div>
  );
}
