"use client";
import legacyCompany from "@/data/legacyCompany.json";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, Variants } from "framer-motion";

/* â”€â”€â”€ Data â”€â”€â”€ */
const factoryData = [
  {
    id: "01",
    name: "NewTech Steels Factory",
    location: "Masuri, Ghaziabad, Uttar Pradesh",
    tag: "Factory",
    region: "UP",
    address: "G 482â€“483, Phase II, MG Road, Masuri, Ghaziabad 201015.",
    image: legacyCompany.factoryImage,
    featured: true,
  },
  {
    id: "02",
    name: "NewTech Steels Office",
    location: "Sector 62, Noida, Uttar Pradesh",
    tag: "Office",
    region: "UP",
    address: "8th Floor, Tower A, IThum Tower, 816, Sector 62, Noida, U.P. 201309.",
    image: "https://cpimg.tistatic.com/09372477/b/4/Zinc-Aluminium-Water-Tank.jpg",
    featured: false,
  },
];

type Factory = (typeof factoryData)[0];

/* â”€â”€â”€ Animation Variants â”€â”€â”€ */
const slideFromLeft: Variants = {
  hidden: { opacity: 0, x: -100 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const slideFromRight: Variants = {
  hidden: { opacity: 0, x: 100 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

/* â”€â”€â”€ Stat Cell â”€â”€â”€ */
const StatCell = ({ num, label }: { num: string; label: string }) => (
  <div className="group relative flex-1 border-r border-gray-100 last:border-r-0 px-6 py-8 min-w-[150px]">
    <span className="absolute top-0 left-0 h-[3px] w-0 bg-blue-500 transition-all duration-500 group-hover:w-full" />
    <div className="text-4xl font-black text-black leading-none uppercase">
      {num}
    </div>
    <div className="mt-2 text-blue-500 text-[10px] uppercase tracking-widest font-bold">
      {label}
    </div>
  </div>
);

/* â”€â”€â”€ Unit Card â”€â”€â”€ */
const UnitCard = ({ factory, onClick }: { factory: Factory; onClick: () => void; }) => (
  <motion.div
    variants={fadeInUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: false, amount: 0.2 }}
    onClick={onClick}
    className={`group relative cursor-pointer overflow-hidden bg-white border border-gray-50 transition-all duration-300 hover:shadow-2xl ${
      factory.featured ? "md:col-span-2" : "col-span-1"
    }`}
  >
    <div className={`relative w-full overflow-hidden ${factory.featured ? "h-[320px]" : "h-[220px]"}`}>
      <Image
        src={factory.image}
        alt={factory.name}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60" />
      <div className="absolute left-4 top-4 bg-blue-500 px-3 py-1 text-xs font-black text-white uppercase tracking-widest">
        {factory.id}
      </div>
      <div className="absolute right-4 top-4 bg-white/90 px-3 py-1 text-[9px] font-bold text-black uppercase tracking-widest">
        {factory.tag}
      </div>
    </div>
    <div className="p-6">
      <h3 className="text-2xl font-black text-black uppercase leading-tight group-hover:text-blue-500 transition-colors">
        {factory.name}
      </h3>
      <p className="mt-2 text-gray-400 text-[11px] uppercase tracking-[2px] font-medium">
        {factory.location}
      </p>
    </div>
    <div className="absolute bottom-6 right-6 h-10 w-10 flex items-center justify-center bg-[#0B2545] text-white transition-all duration-300 group-hover:bg-blue-500 group-hover:-translate-y-1">
      â†’
    </div>
  </motion.div>
);

const TeamSection = () => {
  const [selected, setSelected] = useState<Factory | null>(null);

  useEffect(() => {
    document.body.style.overflow = selected ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [selected]);

  return (
    <section className="pt-6 pb-6 bg-[#fafafa] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading Section */}
        <div className="flex flex-col lg:flex-row gap-8 items-start mb-8">
          <div className="lg:w-1/2">
            <motion.p 
              variants={slideFromLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.5 }}
              className="text-blue-500 font-bold text-xs tracking-[3px] uppercase mb-4"
            >
              Our Infrastructure
            </motion.p>

            <motion.h2 
              variants={slideFromLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.5 }}
              className="text-5xl md:text-7xl font-black uppercase leading-[0.9] tracking-tighter text-black"
            >
              5 Production <br /> 
              <span className="text-blue-500">NewTech Steels</span>
            </motion.h2>

            <motion.div 
              className="w-24 h-1.5 bg-blue-500 mt-8"
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              viewport={{ once: false }}
              transition={{ duration: 1, delay: 0.2 }}
            />
          </div>

          <motion.div 
            className="lg:w-1/2 lg:pt-14"
            variants={slideFromRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
          >
            <p className="text-gray-500 font-bold text-sm leading-relaxed uppercase tracking-wider italic border-l-4 border-blue-500 pl-6">
              Strategically located across India and international borders to ensure seamless delivery and world-class manufacturing standards.
            </p>
          </motion.div>
        </div>

        {/* Stats Row */}
        <motion.div 
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
          className="flex flex-wrap border-t border-b border-gray-200 mb-8 bg-white shadow-sm"
        >
          <StatCell num="02" label="Office & Factory" />
          <StatCell num="04" label="Key Regions" />
          <StatCell num="24/7" label="Production" />
          <StatCell num="100%" label="Quality Check" />
        </motion.div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {factoryData.map((f) => (
            <UnitCard key={f.id} factory={f} onClick={() => setSelected(f)} />
          ))}
        </div>

     
{/* Video Section */}
<motion.div
  variants={fadeInUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: false, amount: 0.2 }}
  className="mt-10 sm:mt-14 md:mt-8 relative group"
>
  {/* Top label bar */}
  <div className="flex items-center justify-between mb-2 sm:mb-3 px-1">
    <div className="flex items-center gap-2 sm:gap-3">
      <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-blue-500 animate-pulse" />
      <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-[3px] sm:tracking-[4px] text-gray-400">
        Live Operations
      </span>
    </div>
    <span className="hidden xs:block text-[8px] sm:text-[10px] font-mono text-gray-300 uppercase tracking-widest">
      Global Manufacturing â€” 2026
    </span>
  </div>

  {/* Video wrapper */}
  <div className="relative overflow-hidden rounded-lg sm:rounded-xl border border-gray-200 shadow-md sm:shadow-xl">

    {/* Corner accents â€” hidden on very small screens */}
    <span className="hidden sm:block absolute top-0 left-0 w-6 h-6 sm:w-8 sm:h-8 border-t-2 border-l-2 border-blue-500 z-10 rounded-tl-xl" />
    <span className="hidden sm:block absolute top-0 right-0 w-6 h-6 sm:w-8 sm:h-8 border-t-2 border-r-2 border-blue-500 z-10 rounded-tr-xl" />
    <span className="hidden sm:block absolute bottom-0 left-0 w-6 h-6 sm:w-8 sm:h-8 border-b-2 border-l-2 border-blue-500 z-10 rounded-bl-xl" />
    <span className="hidden sm:block absolute bottom-0 right-0 w-6 h-6 sm:w-8 sm:h-8 border-b-2 border-r-2 border-blue-500 z-10 rounded-br-xl" />

    {/* Bottom overlay */}
    <div className="absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-3 sm:px-5 md:px-6 py-4 sm:py-5 md:py-6 pointer-events-none">
      <div className="flex flex-row items-end justify-between gap-2 sm:gap-4">

        {/* Left â€” title */}
        <div className="min-w-0">
          <p className="text-blue-500 text-[7px] sm:text-[9px] uppercase tracking-[3px] sm:tracking-[4px] font-black mb-0.5 sm:mb-1">
            Manufacturing Excellence
          </p>
          <h3 className="text-white text-base sm:text-2xl md:text-3xl font-black uppercase leading-tight truncate">
            Storage Solutions. One Team.
          </h3>
        </div>

        {/* Right â€” stats */}
        <div className="flex gap-3 sm:gap-5 md:gap-6 flex-shrink-0">
          {[
            { num: "6+", lbl: "Years Experience" },
            { num: "02",   lbl: "Locations" },
            { num: "On", lbl: "Time Delivery" },
          ].map(({ num, lbl }) => (
            <div key={lbl} className="text-center">
              <div className="text-white text-sm sm:text-xl font-black leading-none">{num}</div>
              <div className="text-blue-400 text-[6px] sm:text-[8px] uppercase tracking-widest mt-0.5 font-bold">{lbl}</div>
            </div>
          ))}
        </div>

      </div>
    </div>

    <motion.img
      className="w-full block max-h-[220px] xs:max-h-[280px] sm:max-h-[400px] md:max-h-[500px] lg:max-h-none object-cover"
      src={legacyCompany.factoryImage}
      alt="NewTech Steels installed zinc aluminium tank"
      animate={{ scale: [1, 1.035] }}
      transition={{ duration: 14, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
    />
  </div>

  {/* Bottom caption */}
  <p className="mt-2 sm:mt-3 text-[8px] sm:text-[10px] text-gray-400 uppercase tracking-[2px] sm:tracking-[3px] text-right font-medium px-1">
    Water Tanks, Liquid Storage & Grain Silos
  </p>
</motion.div>

        {/* CTA Block */}
        {/* <motion.div 
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          className="mt-20 bg-[#0B2545] p-10 md:p-16 relative overflow-hidden group"
        >
          <div className="absolute top-0 left-0 w-2 h-full bg-blue-500 transition-all duration-500 group-hover:w-4" />
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
            <h2 className="text-3xl md:text-5xl font-black text-white uppercase leading-tight">
              Want to visit our <br /> <span className="text-blue-500">facilities?</span>
            </h2>
            <Link href="/contact">
              <button className="bg-blue-500 text-white font-black uppercase tracking-widest px-10 py-5 text-sm hover:bg-white hover:text-black transition-all transform active:scale-95 shadow-xl">
                Schedule a Tour â†’
              </button>
            </Link>
          </div>
        </motion.div> */}
      </div>

      {/* Modal Section (Code remains same as original) */}
      <AnimatePresence>
        {selected && (
            // ... Modal content code here
            <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
                 <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    onClick={() => setSelected(null)}
                    className="absolute inset-0 bg-[#0B2545]/95 backdrop-blur-sm" 
                    />
                    <motion.div 
                    initial={{ scale: 0.9, opacity: 0, y: 20 }} 
                    animate={{ scale: 1, opacity: 1, y: 0 }} 
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    className="relative w-full max-w-5xl bg-white overflow-hidden flex flex-col md:flex-row shadow-2xl"
                    >
                    <button onClick={() => setSelected(null)} className="absolute top-6 right-6 z-20 text-black hover:text-blue-500 text-2xl font-black">âœ•</button>
                    
                    <div className="md:w-1/2 h-[300px] md:h-auto relative">
                        <Image src={selected.image} alt={selected.name} fill className="object-cover" />
                    </div>

                    <div className="md:w-1/2 p-10 md:p-16 flex flex-col justify-center">
                        <p className="text-blue-500 font-bold text-xs tracking-widest uppercase mb-2">{selected.region} REGION</p>
                        <h2 className="text-4xl md:text-5xl font-black text-black uppercase mb-6 leading-tight">{selected.name}</h2>
                        <div className="w-16 h-1 bg-blue-500 mb-8" />
                        <p className="text-sm text-gray-600 font-medium leading-relaxed">{selected.address}</p>
                        <Link href="/contact">
                        <button className="mt-10 border-b-2 border-blue-500 text-blue-500 font-black uppercase text-xs tracking-widest pb-2 hover:text-black hover:border-black transition-all">
                            Inquire About This Unit â†’
                        </button>
                        </Link>
                    </div>
                </motion.div>
            </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default TeamSection;
