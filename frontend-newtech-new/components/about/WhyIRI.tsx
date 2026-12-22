"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

const whyPoints = [
  "Custom tank designs for drinking water, fire protection and industrial liquids.",
  "Storage for raw and treated water, including tanks for effluent and sewage treatment plants.",
  "Quality checks during fabrication and installation.",
  "A 10-year corrosion warranty on the ZINCALUME® sheets."
];

const WhyIRI = () => {
  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
          
          {/* Right Side: Showcase Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <div className="relative rounded-sm overflow-hidden shadow-2xl">
              <Image 
                src="/wp-content/uploads/2025/05/Industrial-Fire-Water-Tank-post-1004x1024.webp"
                alt="NewTech Steels fire water storage tank"
                width={600}
                height={700}
                className="object-cover w-full h-auto"
              />
            </div>
          </motion.div>

          {/* Left Side: Animated List */}
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-2 mb-4">
                 <div className="w-8 h-[2px] bg-blue-500" />
                 <span className="text-blue-500 font-bold text-xs tracking-widest uppercase">
                   Tank Materials
                 </span>
              </div>
              <h2 className="text-4xl font-black text-black uppercase mb-4 tracking-tighter">
                Our Technology
              </h2>
              <div className="mb-6 space-y-4 text-base font-normal leading-relaxed text-gray-700">
                <p>
                  We use Tata BlueScope ZINCALUME® steel for the walls and roofs of
                  our bolted tanks. Its aluminium, zinc and silicon coating helps
                  protect the panels against corrosion in coastal areas and regions
                  with heavy rain or snow.
                </p>
                <p>
                  We select AZ 150 or AZ 200 coatings and steel grades with minimum
                  yield strengths from 300 to 550 MPa to suit each project.
                  The steel meets AS 1397, ASTM A792M, IS 15961 and ISO 9364 standards.
                </p>
              </div>
            </motion.div>

            <div className="space-y-3">
              {whyPoints.map((point, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3 group"
                >
                  <FaCheckCircle className="text-blue-500 mt-1.5 shrink-0 group-hover:scale-125 transition-transform" />
                  <p className="text-gray-700 font-normal text-base leading-relaxed">{point}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyIRI;
