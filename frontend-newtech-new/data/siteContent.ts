export const productCategories = [
  { name: "Zinc Aluminium Tanks", slug: "zinc-aluminium-tanks", image: "https://cpimg.tistatic.com/09372477/b/4/Zinc-Aluminium-Water-Tank.jpg" },
  { name: "Silos", slug: "silos", image: "https://cpimg.tistatic.com/09372479/b/4/500000L-Zinc-Aluminium-Water-Tank.jpg" },
  { name: "Fusion Bond Epoxy Tanks", slug: "fusion-bond-epoxy-tanks", image: "https://cpimg.tistatic.com/09405469/b/4/400000L-Zinc-Aluminium-Water-Tank.jpg" },
  { name: "Liquid Storage Tanks", slug: "liquid-storage-tanks", image: "https://cpimg.tistatic.com/09405488/b/4/Zinc-Aluminum-Liquid-Storage-Tank.jpg" },
  { name: "ETP & STP Storage Tanks", slug: "etp-stp-storage-tanks", image: "https://cpimg.tistatic.com/09405478/b/4/Fire-Water-Tanks.jpg" },
  { name: "Overhead Water Tanks", slug: "overhead-water-tanks", image: "https://cpimg.tistatic.com/09372480/b/4/Steel-Overhead-Water-Tank.jpg" },
  { name: "Underground Water Storage Tanks", slug: "underground-water-storage-tanks", image: "https://cpimg.tistatic.com/09372479/b/4/500000L-Zinc-Aluminium-Water-Tank.jpg" },
  { name: "Industrial Fire Water Tanks", slug: "industrial-fire-water-tanks", image: "https://cpimg.tistatic.com/09405478/b/4/Fire-Water-Tanks.jpg" },
  { name: "Industrial Overhead Tanks", slug: "industrial-overhead-tanks", image: "https://cpimg.tistatic.com/09372480/b/4/Steel-Overhead-Water-Tank.jpg" },
  { name: "Water Tanks", slug: "water-tanks", image: "https://cpimg.tistatic.com/09372477/b/4/Zinc-Aluminium-Water-Tank.jpg" },
  { name: "Zinc Aluminium Storage Tanks", slug: "zinc-aluminium-storage-tanks", image: "https://cpimg.tistatic.com/09372477/b/4/Zinc-Aluminium-Water-Tank.jpg" },
  { name: "Aluminium Water Tanks", slug: "aluminium-water-tanks", image: "https://cpimg.tistatic.com/09372477/b/4/Zinc-Aluminium-Water-Tank.jpg" },
  { name: "DM Water Tanks", slug: "dm-water-tanks", image: "https://cpimg.tistatic.com/09405488/b/4/Zinc-Aluminum-Liquid-Storage-Tank.jpg" },
  { name: "Galvanised Steel Water Tanks", slug: "galvanised-steel-water-tanks", image: "https://cpimg.tistatic.com/09372480/b/4/Steel-Overhead-Water-Tank.jpg" },
  { name: "Hopper Bottom Silos", slug: "hopper-bottom-silos", image: "https://cpimg.tistatic.com/09372479/b/4/500000L-Zinc-Aluminium-Water-Tank.jpg" },
  { name: "Flat Bottom Silos", slug: "flat-bottom-silos", image: "https://cpimg.tistatic.com/09372479/b/4/500000L-Zinc-Aluminium-Water-Tank.jpg" },
];

const productDescription = (name: string) => `<p>${name} from NewTech Steels are engineered to meet demanding industrial, commercial and infrastructure storage requirements. Each solution is planned around site conditions, storage capacity and the intended application.</p><p>NewTech Steels combines quality materials, precision manufacturing and experienced installation teams to deliver reliable storage systems. Our solutions support potable water, raw water, fire water, RO and demineralized water, rainwater harvesting, ETP, STP, WTP and suitable chemical storage.</p><p>Tank design, capacity and configuration can be customised to project requirements. Our team supports customers from planning and fabrication through installation and project handover.</p>`;

export const products = productCategories.map((category) => ({
  _id: category.slug,
  slug: category.slug,
  name: category.name,
  image: category.image,
  category: { name: category.name },
  shortDescription: `Reliable ${category.name.toLowerCase()} designed for project-specific storage needs.`,
  description: productDescription(category.name),
  benefits: ["Customised Design", "Quality Assured", "On-Time Delivery", "Professional Installation"],
  technicalSpecs: { "Design": "Project specific", "Applications": "Industrial and commercial storage", "Standards": "AS 1397:2002, ASTM A792M, IS 15961:2012, ISO 9364" },
}));

export const blogPosts = [
  { _id: "zinc-aluminium-storage", slug: "zinc-aluminium-storage", title: "Zinc Aluminium Tanks for Reliable Water Storage", category: "Storage Solutions", customDate: "2026-11-17", image: productCategories[0].image, metaDescription: "Explore corrosion-resistant bolted panel tank systems for dependable industrial and commercial water storage.", description: productDescription("Zinc Aluminium Water Tanks") },
  { _id: "industrial-fire-water", slug: "industrial-fire-water", title: "Planning Industrial Fire Water Storage", category: "Industrial Applications", customDate: "2026-11-17", image: productCategories[7].image, metaDescription: "Key considerations for dependable fire water storage capacity, installation and project planning.", description: productDescription("Industrial Fire Water Tanks") },
  { _id: "grain-storage-silos", slug: "grain-storage-silos", title: "Grain Storage Silos for Short and Long Term Needs", category: "Silos", customDate: "2026-11-17", image: productCategories[1].image, metaDescription: "NewTech Steels offers silo storage systems for short-term and long-term grain storage requirements.", description: productDescription("Grain Storage Silos") },
  { _id: "etp-stp-storage", slug: "etp-stp-storage", title: "Storage Tanks for ETP and STP Projects", category: "Water Treatment", customDate: "2026-11-17", image: productCategories[4].image, metaDescription: "Storage solutions for water treatment, effluent treatment and sewage treatment applications.", description: productDescription("ETP and STP Storage Tanks") },
];
