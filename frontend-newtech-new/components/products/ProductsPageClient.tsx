"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Factory, Layers, FlaskConical } from "lucide-react";
import { productCategories } from "@/data/legacyCards";

const icons = [<Factory size={20} />, <Layers size={20} />, <Layers size={20} />, <Factory size={20} />, <FlaskConical size={20} />, <Layers size={20} />, <FlaskConical size={20} />];

export default function ProductsPageClient({ categories = productCategories }: { categories?: { name: string; slug: string; url: string; image: string }[] }) {
  return (
    <div className="bg-[#0B2545] min-h-screen pt-32 pb-20 px-6">
      <h1 className="sr-only">Products</h1>
      <h2 className="sr-only">Product Categories</h2>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4">
        {categories.map((cat, index) => (
          <Link key={cat.slug} href={cat.url}>
            <motion.div
              whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.05)" }}
              className="bg-zinc-900/50 border border-white/5 p-6 rounded-xl flex items-center gap-4 cursor-pointer group transition-all"
            >
              <div className="text-blue-500 group-hover:scale-110 transition-transform">
                {icons[index % icons.length]}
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
