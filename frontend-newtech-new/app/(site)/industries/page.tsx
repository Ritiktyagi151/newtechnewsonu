import Image from "next/image";
import Link from "next/link";
import {
  LuArrowUpRight, LuBuilding2, LuDroplets, LuFactory, LuMilk,
  LuWaves, LuWheat, LuZap, LuHardHat,
} from "react-icons/lu";
import company from "@/data/legacyCompany.json";

export const metadata = {
  title: "Industries We Serve | NewTech Steels",
  description: "Explore NewTech Steels storage tanks and silos for agriculture, dairy, manufacturing, power generation, construction and water treatment.",
};

const industries = [
  {
    name: "Agriculture", icon: LuWheat,
    image: "/wp-content/uploads/2024/04/NewTech-Steel-Silos-for-Grain-Storage-Durable-Efficient-Cost-Effective-NEW.jpg",
    description: "Store harvested grain between drying, milling and dispatch.",
    product: "Grain storage silos", href: "/product/silos-storage-tank-manufacturer/",
  },
  {
    name: "Dairy Processing", icon: LuMilk,
    image: "/wp-content/uploads/2024/05/vertical-milk-storage-tank-1499936976-3138560-e1714995957906.jpg",
    description: "Hold bulk milk between collection and processing at dairy plants.",
    product: "Milk silos", href: "/product/milk-silo/",
  },
  {
    name: "Manufacturing", icon: LuFactory,
    image: "/wp-content/uploads/2023/11/Ensuring-Long-Term-Performance-in-Delhis-ETPs-STPs-and-Storage-Tanks-NEW.jpg",
    description: "Keep a dedicated water reserve for factory fire protection systems.",
    product: "Fire water tanks", href: "/new/industrial-fire-water-tank/",
  },
  {
    name: "Power Generation", icon: LuZap,
    image: "/wp-content/uploads/2024/04/The-Top-5-Reasons-of-Choosing-Corrugated-Steel-Storage-Tanks-NEW.jpg",
    description: "Store demineralised water for boiler feed systems at power plants.",
    product: "DM water tanks", href: "/new/dm-water-tank/",
  },
  {
    name: "Construction", icon: LuHardHat,
    image: "/wp-content/uploads/2023/11/Material-Selection-for-ETP-and-STP-Tanks-A-Comprehensive-Guide-for-Efficient-and-Durable-Solutions-new.jpg",
    description: "Supply multiple floors from elevated water storage in residential developments.",
    product: "Overhead tanks", href: "/new/overhead-water-tank/",
  },
  {
    name: "Water Treatment", icon: LuWaves,
    image: "/wp-content/uploads/2024/04/Everything-You-Need-to-Know-About-DM-Water-Tank-Purpose-Design-Industry-Benefits-NEW.jpg",
    description: "Manage wastewater between treatment stages at sewage and effluent plants.",
    product: "ETP and STP tanks", href: "/product/etp-stp-storage-tanks-in-delhi/",
  },
  {
    name: "Municipal Water", icon: LuDroplets,
    image: "/wp-content/uploads/2023/05/WhatsApp-Image-2023-05-09-at-12.21.47-PM.jpeg",
    description: "Buffer changes in daily demand between pumping stations and distribution networks.",
    product: "Water storage tanks", href: "/new/water-tank-manufacturers/",
  },
  {
    name: "Commercial Buildings", icon: LuBuilding2,
    image: "/wp-content/uploads/2023/11/How-to-Determine-the-Ideal-Size-for-Your-Commercial-Water-Storage-Tank-new.jpg",
    description: "Maintain a water reserve for everyday use in offices, schools and retail complexes.",
    product: "Commercial tanks", href: "/product/commercial-water-storage-tanks-in-india/",
  },
];

export default function Industries() {
  return (
    <main className="bg-slate-50 text-[#0B2545]">
      <header className="relative isolate overflow-hidden bg-[#0B2545] text-white">
        <div className="absolute inset-y-0 right-0 -z-10 w-full md:w-3/5">
          <Image src={company.factoryImage} alt="" fill priority sizes="(min-width: 768px) 60vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B2545] via-[#0B2545]/75 to-[#0B2545]/30 md:via-[#0B2545]/25 md:to-transparent" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#06182f] via-transparent to-[#06182f]/40" />
        <div className="mx-auto max-w-7xl px-6 pb-16 pt-36 md:pb-24 xl:pt-52">
          <nav aria-label="Breadcrumb" className="mb-6 flex gap-3 text-xs font-semibold uppercase tracking-widest">
            <Link href="/" className="hover:underline">Home</Link>
            <span aria-hidden="true" className="text-blue-400">/</span>
            <span aria-current="page">Industries</span>
          </nav>
          <h1 className="whitespace-nowrap text-[min(7.5vw,4rem)] font-bold leading-tight tracking-tight">Industries <span className="text-blue-400">We Serve</span></h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-100">
            From grain at harvest to water for a city, explore how NewTech tanks and silos fit into daily operations.
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <h2 className="mb-8 border-l-4 border-blue-600 pl-4 text-3xl font-bold">Storage by industry</h2>
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {industries.map(({ name, icon: Icon, image, description, product, href }) => (
            <li key={name}>
              <Link href={href} className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-blue-400 hover:shadow-lg focus-visible:outline-blue-600">
                <div className="relative aspect-[5/3] overflow-hidden bg-white">
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 293px, (min-width: 640px) 50vw, 100vw"
                    className={`motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105 ${Icon === LuMilk ? "object-contain p-2" : "object-cover"}`}
                  />
                </div>
                <div className="relative flex flex-1 flex-col px-6 pb-6">
                  <Icon aria-hidden="true" className="-mt-6 mb-4 size-12 rounded-lg bg-blue-600 p-2.5 text-white ring-4 ring-white" />
                  <h3 className="text-xl font-bold">{name}</h3>
                  <p className="mb-6 mt-2 leading-relaxed text-slate-600">{description}</p>
                  <span className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-4 text-sm font-semibold text-blue-700">
                    {product}<LuArrowUpRight aria-hidden="true" size={20} />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-xl bg-[#0B2545] p-8 text-white md:flex-row md:items-center md:p-10">
          <div>
            <h2 className="text-2xl font-bold">Which tank fits your project?</h2>
            <p className="mt-2 text-slate-200">Tell us what you need to store, the capacity and your site location.</p>
          </div>
          <Link href="/contact" className="inline-flex shrink-0 items-center gap-3 rounded-md bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700">
            Contact our team <LuArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
