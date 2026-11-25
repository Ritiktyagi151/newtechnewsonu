import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogContent from "@/components/blog/BlogContent";
import BlogsPageClient from "@/components/blog/BlogsPageClient";
import Sidebar from "@/components/blog/Sidebar";
import ProductListingClient from "@/components/products/ProductListingClient";
import ProductDetailClient from "@/components/products/ProductDetailClient";
import ProductsPageClient from "@/components/products/ProductsPageClient";
import LegacyBlogCategoryClient from "@/components/blog/LegacyBlogCategoryClient";
import { blogCards, frontendProductLinks } from "@/data/legacyCards";
import { findLegacyRecord, getLegacySeo, legacyBodyHeadings, legacyArchives, legacyPosts, migratedBlogs, migratedProducts, type LegacyRecord } from "@/data/legacyContent";
import AboutPage from "../about/page";
import ContactPage from "../contact/page";
import HomePage from "../page";

const site = "https://newtechsteels.com";

function productShortcut(slug: string) {
  const key = slug.replace(/^products-/, "");
  return Object.hasOwn(frontendProductLinks, key) ? frontendProductLinks[key] : undefined;
}

function archiveRoute(path: string) {
  const match = path.match(/^(.*\/)page\/([1-9]\d*)\/$/);
  const term = legacyArchives[match?.[1] || path];
  if (term) return { term, page: Number(match?.[2] || 1) };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const path = `/${slug.join("/")}/`;
  const seo = getLegacySeo(path === "/new/" ? "/" : path);
  if (seo) return seo;
  const shortcut = slug.length === 1 ? productShortcut(slug[0]) : undefined;
  if (shortcut) return getLegacySeo(shortcut) || {};

  const archive = archiveRoute(path);
  if (archive) {
    return {
      title: archive.term.name,
      description: archive.term.description,
      alternates: { canonical: site + archive.term.url + (archive.page > 1 ? `page/${archive.page}/` : "") },
    };
  }
  if (path.startsWith("/blog/")) {
    return { ...getLegacySeo("/blog/"), alternates: { canonical: site + path } };
  }
  return {};
}

function Article({ record }: { record: LegacyRecord }) {
  const post = record.type === "post" ? migratedBlogs.find((item) => item._id === record.id) : undefined;
  return (
    <div className="bg-[#0B2545] min-h-screen pt-28 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 mt-10">
          <div className={post ? "w-full lg:w-[68%]" : "w-full lg:w-[80%]"}>
            <BlogContent data={post || {
              title: record.title, image: record.image, imageAlt: record.imageAlt,
              description: legacyBodyHeadings(record.content, 2), customDate: record.modified,
            }} />
          </div>
          {post && <aside className="w-full lg:w-[32%] sticky top-28 h-fit"><Sidebar currentBlog={post} /></aside>}
        </div>
      </div>
    </div>
  );
}

export default async function DynamicPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const path = `/${slug.join("/")}/`;
  if (path === "/blog/") return <BlogsPageClient />;
  const blogPage = Number(path.match(/^\/blog\/(?:page\/)?([1-9]\d*)\/$/)?.[1]);
  if (blogPage) {
    if ((blogPage - 1) * 12 >= legacyPosts.length) return notFound();
    return <BlogsPageClient page={blogPage} />;
  }

  const archive = archiveRoute(path);
  if (archive) {
    const { term, page } = archive;
    const descendants = new Set(Object.values(legacyArchives)
      .filter((item) => item.taxonomy === term.taxonomy && item.url.startsWith(term.url))
      .map((item) => item.slug));
    const matches = (entry: { terms: { slug: string; taxonomy: string }[] }) =>
      entry.terms.some((item) => item.taxonomy === term.taxonomy && descendants.has(item.slug));
    if (term.taxonomy.startsWith("product_")) {
      return <ProductsPageClient categories={migratedProducts.filter(matches).map((product) => ({
        name: product.name, slug: product.slug, url: product.url, image: product.image,
      }))} />;
    }
    const posts = legacyPosts.filter(matches);
    const pageSize = 12;
    const slice = posts.slice((page - 1) * pageSize, page * pageSize);
    if (page > 1 && !slice.length) return notFound();
    const ids = new Set((page === 1 ? posts : slice).map((post) => post.id));
    return <LegacyBlogCategoryClient category={term.name} posts={blogCards.filter((post) => ids.has(post._id))} />;
  }

  const shortcut = slug.length === 1 ? slug[0] : "";
  const categoryShortcut = shortcut.startsWith("products-") ? shortcut.slice(9) : "";
  const shortcutPath = productShortcut(shortcut);
  const record = findLegacyRecord(path === "/new/" ? "/" : path)
    ?? (shortcutPath ? findLegacyRecord(shortcutPath) : undefined);
  if (categoryShortcut && record?.product) {
    const items = migratedProducts.filter((item) => item._id === record.id);
    return <ProductListingClient categorySlug={categoryShortcut} initialProducts={items}
      category={{ name: record.title, image: record.image }} />;
  }
  if (!record) {
    const blog = slug.length === 1 && slug[0].startsWith("blogs-")
      ? legacyPosts.find((post) => post.slug === slug[0].slice(6)) : undefined;
    return blog ? <Article record={blog} /> : notFound();
  }

  const product = migratedProducts.find((item) => item._id === record.id);
  return (
    <>
      {record.schema.map((schema, index) => (
        <script key={index} type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      ))}
      {product ? <ProductDetailClient key={product._id} product={product} />
        : path === "/new/" ? <HomePage />
        : path === "/about-us/" ? <AboutPage />
        : path === "/contact-us/" ? <ContactPage />
        : path === "/product/" ? <ProductsPageClient />
        : <Article record={record} />}
    </>
  );
}
