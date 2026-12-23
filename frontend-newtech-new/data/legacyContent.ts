import source from "./legacyPublic.json";

type Term = { id: string; name: string; slug: string; taxonomy: string; description: string };
export type LegacyRecord = {
  id: string; type: string; slug: string; title: string; url: string; aliases: string[];
  content: string; date: string; modified: string; excerpt: string; product: boolean;
  image: string; imageAlt: string; terms: Term[]; seoTitle: string; seoDescription: string;
  canonical: string; schema: unknown[]; ogTitle: string; ogDescription: string; ogImage: string;
  twitterTitle: string; twitterDescription: string; twitterImage: string; noindex: boolean;
};

const records: LegacyRecord[] = source.records.map((record) => {
  if (record.type !== "post" && !record.product) return record;
  const canonical = "https://newtechsteels.com" + record.url;
  if (record.url === "/fusion-bond-epoxy-tank/") {
    // The archived SEO fields and schema describe the silos page.
    return {
      ...record, canonical, schema: [], seoTitle: record.title, seoDescription: "",
      ogTitle: record.title, ogDescription: "", ogImage: record.image,
      twitterTitle: record.title, twitterDescription: "", twitterImage: record.image,
    };
  }
  return record.canonical === canonical ? record : { ...record, canonical };
});
const paths = new Map<string, LegacyRecord>();
// The aluminium water tank article also has a page copy at the same URL.
// Keep the post and its blog navigation at the original permalink.
for (const record of [...records].sort((a, b) => Number(a.type === "post") - Number(b.type === "post"))) {
  paths.set(record.url, record);
}

for (const record of records) {
  for (const path of record.aliases) {
    if (!paths.has(path)) paths.set(path, record);
  }
}

export const legacyPosts = records.filter((record) => record.type === "post")
  .sort((a, b) => b.date.localeCompare(a.date));
// The template owns the page H1. Keep imported headings within the body section.
export function legacyBodyHeadings(content: string, firstLevel: 2 | 3) {
  let previous = firstLevel - 1;
  const levels: number[] = [];
  return content.replace(/<(\/?)[hH]([1-6])\b([^>]*)>/g, (_, closing: string, number: string, attributes: string) => {
    const original = Number(number);
    if (closing) return `</h${levels.pop() ?? original}>`;
    const level = Math.min(Math.max(original, firstLevel), previous + 1);
    previous = level;
    levels.push(level);
    const style = level === original ? "" : ` data-legacy-heading="${original}"`;
    return `<h${level}${attributes}${style}>`;
  });
}

export const migratedBlogs = legacyPosts.map((record) => ({
  _id: record.id, slug: record.slug, url: record.url, title: record.title,
  category: record.terms.find((term) => term.taxonomy === "category")?.name || "",
  customDate: record.date, createdAt: record.date, image: record.image,
  imageAlt: record.imageAlt,
  metaDescription: record.seoDescription || record.excerpt,
  description: legacyBodyHeadings(record.content, 2), seoTitle: record.seoTitle,
  seoDescription: record.seoDescription, terms: record.terms,
}));
export const migratedProducts = records.filter((record) => record.product).map((record) => ({
  _id: record.id, slug: record.slug, url: record.url, name: record.title,
  image: record.image, imageAlt: record.imageAlt,
  category: { name: record.terms.find((term) => term.taxonomy === "product_cat")?.name || record.title },
  shortDescription: record.excerpt.replace(/<[^>]*>/g, " ") || record.seoDescription,
  description: legacyBodyHeadings(record.content, 3), technicalSpecs: {}, benefits: [],
  seoTitle: record.seoTitle, seoDescription: record.seoDescription, terms: record.terms,
}));
export const migratedCategories = migratedProducts.filter((item) => findLegacyRecord(item.url)?.type === "page").map((product) => ({
  _id: product._id, name: product.name, slug: product.slug, url: product.url, image: product.image,
}));

export const legacyArchives: Record<string, Term & { url: string }> = source.archives;
export function findLegacyRecord(path: string) {
  return paths.get(path.endsWith("/") ? path : `${path}/`);
}

export function getLegacySeo(path: string) {
  const record = findLegacyRecord(path);
  if (!record) return undefined;
  const { seoTitle: title, seoDescription: description, canonical } = record;
  return {
    title: { absolute: title },
    ...(description ? { description } : {}),
    alternates: { canonical },
    ...(record.noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: record.ogTitle,
      description: record.ogDescription,
      ...(record.ogImage ? { images: [{ url: new URL(record.ogImage, canonical).href, alt: record.imageAlt }] } : {}),
      url: canonical,
      type: record.type === "post" ? "article" as const : "website" as const,
    },
    twitter: {
      title: record.twitterTitle || record.ogTitle,
      description: record.twitterDescription || record.ogDescription,
      ...(record.twitterImage || record.ogImage ? { images: [new URL(record.twitterImage || record.ogImage, canonical).href] } : {}),
    },
  };
}

