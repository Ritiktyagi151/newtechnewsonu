"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { frontendProductLinks, productCards } from "@/data/legacyCards";

const featuredProducts = [
  {
    id: 1,
    name: "Zinc Aluminium Water Tanks",
    slug: "zinc-aluminium-water-tanks",
    cat: "industries",
    desc: "Corrosion-resistant bolted panel tanks for dependable water storage across industrial and commercial applications.",
    image: "/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-24-at-12.28.00_efa759b3-1004x1024.jpg",
    tags: ["Water Storage", "Custom Capacity"],
    specs: [{ val: "Zinc Aluminium Steel", lbl: "Material" }, { val: "Custom", lbl: "Capacity" }],
    isNew: true,
  },
  {
    id: 2,
    name: "Overhead Water Tanks",
    slug: "overhead-water-tanks",
    cat: "industries",
    desc: "Elevated storage systems planned to meet your site, capacity and water supply requirements.",
    image: "/wp-content/uploads/2025/05/4-3.jpg",
    tags: ["Elevated Storage", "Custom Design"],
    specs: [{ val: "Bolted Panel", lbl: "Construction" }, { val: "Site Specific", lbl: "Design" }],
    isNew: true,
  },
  {
    id: 3,
    name: "Underground Water Storage",
    slug: "underground-water-storage",
    cat: "industries",
    desc: "Space-conscious tank systems for reliable water storage and water management projects.",
    image: "/wp-content/uploads/2025/05/Underground-Water-Storage-Tankpost-1004x1024.webp",
    tags: ["Underground", "Water Storage"],
    specs: [{ val: "Bolted Panel", lbl: "Construction" }, { val: "Custom", lbl: "Capacity" }],
    isNew: false,
  },
  {
    id: 4,
    name: "Industrial Fire Water Tanks",
    slug: "industrial-fire-water-tanks",
    cat: "industries",
    desc: "Dedicated fire water storage solutions for industrial sites and facility protection systems.",
    image: "/wp-content/uploads/2025/05/Industrial-Fire-Water-Tank-post-1004x1024.webp",
    tags: ["Fire Protection", "Industrial"],
    specs: [{ val: "Zinc Aluminium", lbl: "Material" }, { val: "Project Specific", lbl: "Capacity" }],
    isNew: true,
  },
  {
    id: 5,
    name: "Liquid Storage Tanks",
    slug: "liquid-storage-tanks",
    cat: "storage-tanks",
    desc: "Configurable tank systems for process water, treated water and suitable industrial liquid applications.",
    image: "/wp-content/uploads/2023/05/WhatsApp-Image-2023-05-09-at-12.21.47-PM.jpeg",
    tags: ["Industrial Liquids", "Custom Design"],
    specs: [
      { val: "Zinc Aluminium", lbl: "Material" },
      { val: "Corrosion Resistant", lbl: "Protection" },
      { val: "Industrial Use", lbl: "Application" },
      { val: "Custom", lbl: "Dimensions" },
      { val: "Project Specific", lbl: "Capacity" },
    ],
    isNew: false,
  },
  {
    id: 6,
    name: "Grain Storage Silos",
    slug: "grain-storage-silos",
    cat: "storage-tanks",
    desc: "Purpose-designed silos for secure, efficient storage of grain and other bulk materials.",
    image: "/wp-content/uploads/2023/05/hopper_bottom_silos.jpg",
    tags: ["Bulk Storage", "Agriculture"],
    specs: [{ val: "Bolted Panels", lbl: "Construction" }, { val: "Bespoke", lbl: "Capacity" }],
    isNew: false,
  },
  {
    id: 7,
    name: "Turnkey Projects",
    slug: "turnkey-project",
    cat: "special",
    desc: "Integrated ETP and STP storage systems for wastewater treatment and water management projects.",
    image: "/wp-content/uploads/2024/02/DPS-Tank.jpg",
    tags: ["ETP", "STP"],
    specs: [{ val: "Engineered", lbl: "Solution" }, { val: "Project Specific", lbl: "Scope" }],
    isNew: true,
  },
    {
    id: 8,
    name: "Industrial Overhead Tanks",
    slug: "industrial-overhead-tanks",
    cat: "special",
    desc: "Large-capacity elevated tanks, designed and installed to suit the needs of your project.",
    image: "/wp-content/uploads/2025/05/Industrial-Over-Head-Tank-Manufacturerpost-1004x1024.webp",
    tags: ["Elevated", "Industrial"],
    specs: [{ val: "Custom", lbl: "Capacity" }, { val: "Site Specific", lbl: "Installation" }],
    isNew: true,
  },
];

const productData = featuredProducts.map((product) => {
  const url = frontendProductLinks[product.slug];
  const record = productCards.find((item) => item.url === url);
  return {
    ...product, url,
    name: record ? record.name : product.name,
    desc: record ? record.summary || product.desc : product.desc,
    image: record ? record.image || product.image : product.image,
    imageAlt: record ? record.imageAlt : product.name,
  };
});

function useInView(margin = "-50px"): [React.RefObject<HTMLDivElement>, boolean] {
  const ref = useRef<HTMLDivElement>(null!);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setInView(true); obs.disconnect(); }
      },
      { rootMargin: margin }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [margin]);
  return [ref, inView];
}

const ProductSection = () => {
  const [labelRef,   labelInView]   = useInView();
  const [headingRef, headingInView] = useInView();
  const [barRef,     barInView]     = useInView();
  const [descRef,    descInView]    = useInView();

  return (
    <>
      <style>{`
        @keyframes slide-left     { from{opacity:0;transform:translateX(-80px)} to{opacity:1;transform:translateX(0)} }
        @keyframes slide-right    { from{opacity:0;transform:translateX(80px)}  to{opacity:1;transform:translateX(0)} }
        @keyframes slide-up       { from{opacity:0;transform:translateY(60px)}  to{opacity:1;transform:translateY(0)} }
        @keyframes card-in        { from{opacity:0;transform:translateY(30px)}  to{opacity:1;transform:translateY(0)} }
        @keyframes width-grow     { from{width:0px} to{width:80px} }
      `}</style>

      <section className="bg-[#fcfaf7] py-10 sm:py-12 md:py-8 font-['DM_Sans']">
        <div className="mx-auto md:max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* ── HEADER ── */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-5 mb-10 sm:mb-12 md:mb-8">
            <div className="lg:w-1/2">
              <p
                ref={labelRef}
                className="text-blue-500 font-bold text-[10px] sm:text-xs tracking-[3px] uppercase mb-3 sm:mb-4"
                style={labelInView ? { animation: "slide-left 0.8s ease-out both" } : { opacity: 0 }}
              >
                Catalogue 2026
              </p>

              <h2
                ref={headingRef}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold uppercase leading-tight tracking-tighter text-black"
                style={headingInView ? { animation: "slide-right 0.8s ease-out both" } : { opacity: 0 }}
              >
                OUR PRODUCTS <br />
                <span className="text-blue-500 font-extrabold text-xl sm:text-2xl md:text-3xl lg:text-4xl">
                  & SOLUTIONS
                </span>
              </h2>

              <div
                ref={barRef}
                className="h-1 bg-blue-500 mt-2 sm:mt-6"
                style={barInView ? { animation: "width-grow 1s ease-out 0.5s both" } : { width: 0 }}
              />
            </div>

            <div className="max-w-xs">
              <p
                ref={descRef}
                className="text-gray-500 text-xs sm:text-sm leading-relaxed border-l-2 border-blue-500 pl-4 sm:pl-5"
                style={descInView ? { animation: "slide-right 0.8s ease-out 0.2s both" } : { opacity: 0 }}
              >
                Engineered tanks and silos for dependable water and liquid storage across industries.
              </p>
            </div>
          </div>

          {/* ── PRODUCT GRID ── */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5 md:gap-6">
            {productData.map((p, i) => (
              <Link
                key={p.id}
                href={p.url}
                className="group relative cursor-pointer bg-white border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden rounded-sm block"
                style={{ animation: `card-in 0.5s ease-out ${i * 0.05}s both` }}
              >
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] group-hover:opacity-[0.05] transition-opacity" />
                <div className="absolute -inset-0.5 bg-gradient-to-br from-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />

                <div
                  className="relative w-full aspect-[1004/1024] overflow-hidden bg-gray-50 border-b border-gray-50"
                >
                  <Image
                    src={p.image}
                    alt={p.imageAlt}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-contain"
                    priority={i < 4}
                  />
                  {p.isNew && (
                    <span className="absolute top-2 left-2 sm:top-4 sm:left-4 z-20 bg-blue-500 text-white text-[7px] sm:text-[8px] px-1.5 sm:px-2 py-0.5 sm:py-1 uppercase tracking-widest font-bold shadow-sm">
                      New
                    </span>
                  )}
                  <div className="absolute inset-0 z-10 bg-[#0B2545]/0 group-hover:bg-[#0B2545]/10 transition-colors duration-300 hidden sm:flex items-center justify-center pointer-events-none">
                    <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 bg-white/95 text-black px-3 sm:px-4 py-1.5 sm:py-2 text-[9px] sm:text-[10px] font-mono tracking-tighter shadow-xl">
                      VIEW DETAILS
                    </span>
                  </div>
                </div>

                <div className="relative z-10 p-3 sm:p-5 md:p-6 bg-white group-hover:bg-white/95 transition-colors">
                  <h3
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                    className="text-lg sm:text-2xl text-[#111] group-hover:text-blue-500 transition-colors leading-tight tracking-wide"
                  >
                    {p.name}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1 sm:mt-2 line-clamp-3 leading-relaxed">
                    {p.desc}
                  </p>
                  <div className="mt-2 sm:mt-5 flex justify-between items-center border-t pt-2 sm:pt-4 border-gray-50">
                    <span className="text-[7px] sm:text-[9px] font-mono text-gray-400 group-hover:text-blue-500 transition-colors uppercase tracking-widest">
                      {p.cat.replace("-", " ")}
                    </span>
                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gray-50 group-hover:bg-blue-500 group-hover:text-white flex items-center justify-center transition-all">
                      <span className="text-xs">→</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>
    </>
  );
};

export default ProductSection;
