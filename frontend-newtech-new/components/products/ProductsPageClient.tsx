"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Factory, Layers, FlaskConical } from "lucide-react";
import { productCategories } from "@/data/legacyCards";

const icons = [Factory, Layers, Layers, Factory, FlaskConical, Layers, FlaskConical];

export default function ProductsPageClient({ categories = productCategories }: { categories?: { name: string; slug: string; url: string; image: string }[] }) {
  return (
      <div className="bg-[#0B2545] min-h-screen pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6">
      <h1 className="sr-only">Products</h1>
      <h2 className="sr-only">Product Categories</h2>
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
        {categories.map((cat, index) => (
          <Link key={cat.slug} href={cat.url}>
            <motion.div
              whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.05)" }}
              className="bg-zinc-900/50 border border-white/5 p-6 rounded-xl flex items-center gap-4 cursor-pointer group transition-all"
            >
              <div className="text-blue-500 group-hover:scale-110 transition-transform">
                {(() => { const Icon = icons[index % icons.length]; return <Icon size={20} aria-hidden="true" />; })()}
              </div>
              <span className="text-white font-bold uppercase text-xs tracking-wider">
                {cat.name}
              </span>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
