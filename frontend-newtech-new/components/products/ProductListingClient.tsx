"use client";

import ProductCard from "./ProductCard";
import { motion } from "framer-motion";

type CategoryBannerData = {
  name?: string;
  image?: string;
  banner?: {
    desktop?: string;
    mobile?: string;
    height?: string;
  };
} | null;

function resolveAssetUrl(value?: string) {
  if (!value) {
    return "";
  }

  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") || "";
  return value.startsWith("/uploads/") ? `${baseUrl}${value}` : value;
}

export default function ProductListingClient({
  categorySlug,
  initialProducts = [],
  category,
}: {
  categorySlug: string;
  initialProducts: any[];
  category?: CategoryBannerData;
}) {

  const categoryName = category?.name || categorySlug.replace(/-/g, " ");
  const desktopBanner =
    resolveAssetUrl(category?.banner?.desktop) ||
    resolveAssetUrl(category?.image) ||
    "/wp-content/uploads/2025/06/TANK-BANNER.jpg";
  const mobileBanner =
    resolveAssetUrl(category?.banner?.mobile) ||
    resolveAssetUrl(category?.banner?.desktop) ||
    resolveAssetUrl(category?.image) ||
    "/wp-content/uploads/2025/06/TANK-BANNER.jpg";
  const bannerHeight = category?.banner?.height?.trim() || "450px";


  return (
    <main className="min-h-screen   pb-20  selection:bg-blue-500/30">
      <div className="w-full relative overflow-hidden h-[min(450px,70svh)] min-h-[320px] md:h-[var(--category-banner-height)]" style={{ "--category-banner-height": bannerHeight } as React.CSSProperties}>
        <picture>
          <source media="(max-width: 767px)" srcSet={mobileBanner} />
          <img
            className="w-full h-full object-cover"
            src={desktopBanner}
            alt={`${categoryName} banner`}
          />
        </picture>
        <div className="absolute inset-0 bg-[#0B2545]/45" />

        {/* Text Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">

          <header className=" border-l-4 px-6 border-blue-500 pl-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-blue-500 font-black tracking-[0.4em] uppercase text-[10px] mb-2 italic">
                Premium Solutions
              </p>
              <h1 className="text-[clamp(2rem,8vw,5rem)] md:text-8xl font-black text-white uppercase italic tracking-tighter leading-[0.95] break-words">
                {categoryName} <br />

              </h1>
            </motion.div>
          </header>
        </div>
      </div>
      <div className="max-w-7xl mx-auto">

        {/* <header className="mb-16 mt-6 border-l-4 px-6 border-blue-500 pl-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-blue-500 font-black tracking-[0.4em] uppercase text-[10px] mb-2 italic">
              Premium Solutions
            </p>
            <h1 className="text-5xl md:text-8xl font-black text-white uppercase italic tracking-tighter leading-[0.8]">
              {categoryName} <br />
             
            </h1>
          </motion.div>
        </header> */}

        <h2 className="sr-only">Products in {categoryName}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {initialProducts.length > 0 ? (
            initialProducts.map((item, index) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={item} />
              </motion.div>
            ))
          ) : (
            <div className="py-32 text-center col-span-full bg-white/5 border border-white/10 rounded-[3rem] backdrop-blur-sm">
              <p className="text-gray-600 uppercase font-black tracking-[0.2em] italic text-xl">
                No products found in <span className="text-blue-500">{categoryName}</span>
              </p>
              <p className="text-gray-700 mt-2 text-sm font-bold uppercase">
                WE ARE UPDATING OUR INVENTORY. PLEASE CONTACT US FOR CUSTOM REQUIREMENTS.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
