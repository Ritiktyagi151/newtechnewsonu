import legacyCompany from "@/data/legacyCompany.json";
import Link from "next/link";
import Image from "next/image";
import { FaFacebookF, FaYoutube, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";

const productLinks = [
  { label: "Water Tank Manufacturers", href: "/new/water-tank-manufacturers/" },
  { label: "DM Water Tank", href: "/new/dm-water-tank/" },
  { label: "Overhead Water Tank", href: "/new/overhead-water-tank/" },
  { label: "Zinc Aluminium Water Tank Manufacturer", href: "/new/zinc-aluminium-storage-tanks/" },
];
const importantLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blogs" },
  { label: "Contact", href: "/contact" },
  { label: "Gallery", href: "/gallery" },
];
const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/newtechsteelsgzb", icon: FaFacebookF },
  { label: "Twitter", href: "https://x.com/infonewtec34282", icon: FaTwitter },
  { label: "YouTube", href: "https://www.youtube.com/@newtechsteels/featured", icon: FaYoutube },
  { label: "Instagram", href: "https://www.instagram.com/newtech.steels/", icon: FaInstagram },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/newtech-steels-860bab285", icon: FaLinkedin },
];
const headingClass = "relative mb-8 pb-4 text-[22px] font-bold leading-tight text-white after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-[63px] after:bg-white";

export default function Footer() {
  return (
    <footer className="bg-[#22284f] font-sans text-[18px] font-normal text-[#d0d2df] lg:text-[20px]">
      <div className="mx-auto grid max-w-[1450px] grid-cols-1 gap-10 px-6 pb-9 pt-7 sm:grid-cols-2 lg:min-h-[537px] lg:grid-cols-[2fr_1.05fr_1.05fr_2fr] lg:gap-10 xl:gap-12">
        <div>
          <Link href="/" aria-label="NewTech Steels home" className="mb-3 block w-fit">
            <Image src={legacyCompany.logo} alt="NewTech Steels — Conservation with Innovation" width={300} height={65} className="h-auto w-[300px] max-w-full" />
          </Link>
          <p className="leading-[1.75]">
            At NewTech Steels , we take pride in our expertise in manufacturing a range of top-tier storage solutions. Our product lineup includes Bolted Panel Storage Tanks, Zinc Aluminium Tanks, PVC Liners, and Grain Silos, all crafted to meet and exceed international standards
          </p>
          <Link href="/about" className="mt-5 inline-flex items-center justify-center rounded border border-white px-5 py-2 text-base font-semibold text-white transition-colors hover:bg-white hover:text-[#22284f]">Read More</Link>
        </div>

        <nav aria-label="Footer product links">
          <h2 className={headingClass}>Product Links</h2>
          <ul className="space-y-12 lg:pl-5">
            {productLinks.map(({ label, href }) => (
              <li key={href}><Link href={href} className="block leading-[1.05] transition-colors hover:text-white">{label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer important links">
          <h2 className={headingClass}>Important Links</h2>
          <ul className="space-y-7 lg:pl-6">
            {importantLinks.map(({ label, href }) => (
              <li key={href}><Link href={href} className="transition-colors hover:text-white">{label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={`${headingClass} mb-4 after:w-[115px]`}>Get In Touch</h2>
          <div className="space-y-4 leading-[1.75]">
            <p className="text-[18px]">NEWTECH STEELS INDUSTRIES PRIVATE LIMITED</p>
            <div>
              <p>Factory Address: G 482 – 483 Phase II MG Road Masuri Ghaziabad 201015</p>
              <p>Office Address: 8th floor , Tower A, ITHUM Tower, 816, Sector 62 Noida U.P 201309</p>
            </div>
            <p className="text-white">
              <a href="mailto:info@newtechsteels.com" className="hover:underline">info@newtechsteels.com</a>,<br />
              <a href="mailto:sales@newtechsteels.com" className="hover:underline">sales@newtechsteels.com</a>
            </p>
            <p className="text-[18px]">
              <a href="tel:+919205066671" className="hover:text-white">+919205066671</a>,{" "}
              <a href="tel:+919205066656" className="hover:text-white">9205066656</a>,{" "}
              <a href="tel:+919205066657" className="hover:text-white">9205066657</a>
            </p>
            <p>GST No. 09AAKCN1896Q1ZE</p>
          </div>
          <div className="mt-6 flex items-center gap-9 text-white lg:pl-5">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-70"><Icon size={28} /></a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-4">
        <p className="mx-auto max-w-[1450px] text-center leading-relaxed lg:text-right">Copyright © 2023. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

