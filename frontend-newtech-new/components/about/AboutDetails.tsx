"use client";
import legacyCompany from "@/data/legacyCompany.json";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";


const AboutDetails = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Side: Image with Decorative Elements */}
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:w-1/2 relative"
          >
            {/* Main Industrial Image */}
            <div className="relative z-10 rounded-sm overflow-hidden shadow-2xl border-b-8 border-blue-500">
              <Image 
                src={legacyCompany.aboutImage} 
                alt="NewTech Steels company photo" 
                width={600}
                height={450}
                className="object-cover w-full h-auto"
              />
              
              {/* Logo Overlay like in your image */}
              <div className="absolute top-4 left-4 p-2 shadow-md rounded-sm">
                <Image 
                  src={legacyCompany.colorLogo} 
                  alt="NewTech Steels Logo" 
                  width={100} 
                  height={40} 
                  className="object-contain"
                />
              </div>
            </div>

            {/* Decorative Background Element */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-500/10 -z-0" />
          </motion.div>

          {/* Right Side: Content Section */}
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="w-full lg:w-1/2"
          >
            {/* Section Tag */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((dot) => (
                  <div key={dot} className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                ))}
              </div>
              <span className="text-blue-500 font-bold text-xs tracking-[4px] uppercase">
                About Us
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="[container-type:inline-size] font-bold text-[#0B2545] tracking-tight leading-tight mb-6">
              <span className="block text-[min(6.5cqi,2.25rem)]">
                Greetings from NewTech Steels
                <span className="block text-blue-600">Engineered Storage Solutions</span>
              </span>
            </h2>

            {/* Description Text */}
            <div className="space-y-5 text-base leading-7 text-slate-700">
              <p>
                NewTech Steels designs, manufactures and installs steel storage
                tanks in Delhi NCR. Our team brings over six years of experience
                to every project, from the first design drawings to installation
                on site.
              </p>
              <p>
                We build bolted panel tanks, zinc aluminium tanks and grain silos.
                We also supply PVC liners and customise tank designs to suit the
                available space and the material being stored.
              </p>
              <div className="border-t border-slate-200 pt-5">
                <h3 className="mb-3 text-lg font-bold text-[#0B2545]">Water storage applications</h3>
                <ul className="list-disc space-y-2 pl-5 marker:text-blue-600">
                  <li>Fire protection systems</li>
                  <li>
                    <Link href="/product/industrial-ro-or-dm-water-storage-tanks/" className="text-blue-700 underline underline-offset-4">
                      Industrial RO and DM water storage
                    </Link>
                  </li>
                  <li>Effluent and sewage treatment plants</li>
                </ul>
              </div>
              <p className="text-sm leading-6 text-slate-600">
                <strong className="text-[#0B2545]">Steel standards</strong> · AS 1397:2002,
                ASTM A792M, IS 15961:2012 and ISO 9364
              </p>
            </div>

            {/* Action Button */}
            <Link href="/contact" className="mt-7 inline-flex rounded-md bg-[#0B2545] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-blue-700">
              Contact Our Experts
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutDetails;
