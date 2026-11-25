import cards from "./legacyCards.json";

export const blogCards = cards.blogs;
export const blogCategories = cards.blogCategories;
export const productCards = cards.products;
export const productCategories = productCards.filter((product) => product.url !== "/project/");

// Product shortcuts already used by the new frontend.
export const frontendProductLinks: Record<string, string> = {
  "zinc-aluminium-water-tanks": "/new/zinc-aluminium-storage-tanks/",
  "zinc-aluminium-tanks": "/product/zinc-aluminum-tank-manufacturing-company/",
  "overhead-water-tanks": "/new/overhead-water-tank/",
  "underground-water-storage": "/new/underground-water-storage-tank/",
  "underground-water-storage-tanks": "/new/underground-water-storage-tank/",
  "industrial-fire-water-tanks": "/new/industrial-fire-water-tank/",
  "liquid-storage-tanks": "/product/liquid-storage-tanks-manufacturer/",
  "grain-storage-silos": "/product/silos-storage-tank-manufacturer/",
  "silos": "/product/silos-storage-tank-manufacturer/",
  "hopper-bottom-silos": "/product/silos-storage-tank-manufacturer/",
  "flat-bottom-silos": "/product/silos-storage-tank-manufacturer/",
  "turnkey-project": "/project/",
  "industrial-overhead-tanks": "/new/industrial-over-head-tank-manufacturer/",
  "fusion-bond-epoxy-tanks": "/fusion-bond-epoxy-tank/",
  "etp-stp-storage-tanks": "/product/etp-stp-storage-tanks-in-delhi/",
  "water-tanks": "/new/water-tank-manufacturers/",
  "zinc-aluminium-storage-tanks": "/new/zinc-aluminium-storage-tanks/",
  "aluminium-water-tanks": "/new/aluminium-water-tank/",
  "dm-water-tanks": "/new/dm-water-tank/",
  "galvanised-steel-water-tanks": "/new/galvanised-steel-water-tank/",
};
