"use client";
import legacyCompany from "@/data/legacyCompany.json";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  FaFacebookF, FaYoutube, FaLinkedinIn, FaTwitter, FaInstagram,
  FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaChevronRight 
} from "react-icons/fa";
import { productCategories } from "@/data/legacyCards";

// 1. Interface add kiya taaki TypeScript ko pata chale 'item' mein kya hai
const categories = productCategories;

const Footer = () => {
  return (
    <footer className="bg-[#0B2545] text-white pt-16 font-sans border-t border-white/50">
      {/* --- TOP FOOTER SECTION --- */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">
        
        {/* Section 1: About Us */}
        <div className="flex flex-col space-y-6">
          <h3 className="text-xl font-bold uppercase tracking-widest border-l-4 border-blue-500 pl-3">
            About Us
          </h3>
          <p className="text-gray-300 text-sm leading-relaxed text-pretty">
            NewTech Steels Industries Private Limited provides engineered zinc aluminium tanks, liquid storage systems and grain silos for industrial and infrastructure projects.
          </p>
          <div className="flex gap-4">
            <Link href="https://www.facebook.com/" target="_blank" className="bg-[#1877F2] p-3 rounded-sm hover:opacity-80 transition-all text-white"><FaFacebookF size={14}/></Link>
            <Link href="https://www.linkedin.com/" target="_blank" className="bg-[#0A66C2] p-3 rounded-sm hover:opacity-80 transition-all text-white"><FaLinkedinIn size={14}/></Link>
            <Link href="https://www.youtube.com/" target="_blank" className="bg-[#FF0000] p-3 rounded-sm hover:opacity-80 transition-all text-white"><FaYoutube size={14}/></Link>
          </div>
        </div>

        {/* Section 2: Useful Links (Tag Cloud) */}
        <div className="flex flex-col space-y-6">
          <h3 className="text-xl font-bold uppercase tracking-widest border-l-4 border-blue-500 pl-3">
            Useful Links
          </h3>
          <div className="flex flex-wrap gap-2">
            {['Home', 'About', 'Products', 'Blogs', 'Career','Contact'].map((tag) => (
              <Link 
                key={tag} 
                href={tag === 'Home' ? '/' : tag === 'Products' ? '/products' : tag === 'Blogs' ? '/blogs' : `/${tag.toLowerCase()}`} 
                className="border border-gray-700 px-4 py-2 text-[11px] font-bold uppercase tracking-wider hover:bg-blue-500 hover:border-blue-500 transition-all"
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>

        {/* Section 3: Industry Products (DYNAMIC FETCH) */}
        <div className="flex flex-col space-y-6">
          <h3 className="text-xl font-bold uppercase tracking-widest border-l-4 border-blue-500 pl-3">
            Our Products
          </h3>
          <ul className="space-y-3">
            {categories.slice(0, 6).map((item) => ( 
              <li key={item._id || item.slug} className="group">
                <Link 
                  href={item.url} 
                  className="text-gray-400 hover:text-blue-500 flex items-center gap-2 text-[13px] transition-all uppercase font-semibold tracking-tight"
                >
                  <FaChevronRight size={10} className="text-blue-500 group-hover:translate-x-1 transition-transform"/>
                  {item.name}
                </Link>
              </li>
            ))}
            {categories.length === 0 && (
              <p className="text-gray-600 text-[11px]">Loading products...</p>
            )}
          </ul>
        </div>

        {/* Section 4: Contact Detail */}
        <div className="flex flex-col space-y-6">
          <h3 className="text-xl font-bold uppercase tracking-widest border-l-4 border-blue-500 pl-3">
            Contact Detail
          </h3>
          <div className="space-y-4 text-sm text-gray-400">
            <div className="flex items-start gap-3">
              <FaPhoneAlt className="text-blue-500 mt-1 flex-shrink-0" />
              <div>
                <Link href="tel:+919205066671" className="hover:text-blue-500 block">+91 92050 66671</Link>
                <Link href="tel:+919205066656" className="hover:text-blue-500 block">+91 92050 66656</Link>
                <p className="text-[10px] uppercase text-gray-600">Customer Support</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FaEnvelope className="text-blue-500 mt-1 flex-shrink-0" />
              <div>
                <Link href="mailto:info@newtechsteels.com" className="hover:text-blue-500 block">info@newtechsteels.com</Link>
                <p className="text-[10px] uppercase text-gray-600">Email for query</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-blue-500 mt-1 flex-shrink-0" />
              <p className="leading-snug">8th Floor, Tower A, IThum Tower, Sector 62, Noida, U.P. 201309</p>
            </div>
          </div>
        </div>
      </div>

      {/* --- BOTTOM BAR --- */}
      <div className="bg-[#0B2545] py-4 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-8 text-center lg:text-left">
          
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <Link href="/" className="hover:opacity-80 transition-opacity">
              <Image 
                src={legacyCompany.logo} 
                alt="NewTech Steels Logo" 
                width={200} 
                height={200} 
                className="object-contain w-auto h-10 "
              />
            </Link>
            <span className="text-gray-400 text-[11px] border-gray-800 sm:border-l sm:pl-6 py-1">
              Â© 2026. All rights reserved.
            </span>
          </div>

          <div className="flex gap-6 ">
            <Link href="https://www.facebook.com/" className="text-[#1877F2] transition-colors"><FaFacebookF size={19}/></Link>
            <Link href="https://www.linkedin.com/" className="text-[#0A66C2] transition-colors"><FaLinkedinIn size={19}/></Link>
            <Link href="https://www.youtube.com/" className="text-[#FF0000] transition-colors"><FaYoutube size={19}/></Link>
          </div>
          
          <div className="text-[11px] text-gray-500 uppercase tracking-widest">
            Developed By <Link href="https://jaikvik.com" target="_blank" className="text-blue-500 hover:underline">Jaikvik Technology India Pvt Ltd</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
