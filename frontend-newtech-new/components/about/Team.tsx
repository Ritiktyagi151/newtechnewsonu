"use client";
import legacyCompany from "@/data/legacyCompany.json";
import React from "react";
import Image from "next/image";

const factoryData = [
  {
    id: "01",
    name: "NewTech Steels Factory",
    location: "G 482â€“483, Phase II, MG Road, Masuri, Ghaziabad 201015",
    description: "Manufacturing and tank installation facilities.",
    image: legacyCompany.factoryImage,
  },
  {
    id: "02",
    name: "NewTech Steels Office",
    location: "8th Floor, Tower A, IThum Tower, Sector 62, Noida, U.P. 201309",
    description: "Sales and project coordination for storage solutions.",
    image: "/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-24-at-12.28.00_efa759b3-1004x1024.jpg",
  },
];

const Factories = () => {
  return (
    <section className="py-24 bg-white text-gray-800">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-4xl mb-20">
          <h4 className="text-blue-600 font-bold tracking-[3px] uppercase text-xs mb-3">
            Our Infrastructure
          </h4>
          <h2 className="text-5xl md:text-7xl font-black uppercase leading-[0.9] text-zinc-950">
            Our Team & <br /> 
            <span className="text-zinc-400">Facilities</span>
          </h2>
        </div>

        {/* Factories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-16 gap-x-12">
          {factoryData.map((factory) => (
            <div key={factory.id} className="group cursor-default">
              
              {/* Image Container */}
              <div className="relative h-[350px] md:h-[450px] w-full overflow-hidden bg-zinc-100 mb-6">
                <Image
                  src={factory.image}
                  alt={factory.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Number Overlay */}
                <div className="absolute top-0 right-0 bg-blue-500 text-white font-black text-2xl px-4 py-2">
                  {factory.id}
                </div>
              </div>

              {/* Info Content */}
              <div className="flex flex-col border-b border-zinc-200 pb-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900 group-hover:text-blue-600 transition-colors">
                      {factory.name}
                    </h3>
                    <p className="text-blue-600 font-bold text-xs uppercase tracking-widest mt-1">
                      {factory.location}
                    </p>
                  </div>
                </div>
                
                <p className="text-zinc-500 text-sm leading-relaxed max-w-md">
                  {factory.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Call to Action */}
        <div className="mt-20 p-12 bg-zinc-950 text-white flex flex-col md:flex-row items-center justify-between gap-8">
          <h3 className="text-3xl font-bold uppercase italic tracking-tighter">
            Want to visit our <span className="text-blue-500 underline">facilities?</span>
          </h3>
          <button className="px-8 py-4 bg-blue-600 hover:bg-white hover:text-black transition-all font-bold uppercase text-sm tracking-widest">
            Schedule a Factory Tour
          </button>
        </div>

      </div>
    </section>
  );
};

export default Factories;
