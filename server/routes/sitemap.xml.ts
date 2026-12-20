// The list of pages for search engines, built from the fixed pages plus every
// brand, product range, product and news post in the content system.
import { newsTranslations } from "../../app/locales/news.js";

const SITE = "https://www.banzab.com";
const SANITY_QUERY_URL =
  "https://phie67rt.apicdn.sanity.io/v2024-01-01/data/query/production";

const fixedPages = ["/privacy"];

// Pages published in English, Kurdish and Arabic. Each version lists the
// others, so search engines show the right one to each reader.
const translatedPages = [
  "/",
  "/brands",
  "/franchising",
  "/newsroom",
  "/about",
  "/contact",
  "/brands/smoothie-season/gift-card",
];
// Brands whose own page is also published in Kurdish and Arabic
// (the same list as TRANSLATED_BRANDS in app/utils/locales.js).
const translatedBrands = ["smoothie-season", "gravaa", "pyarra"];
const languages = [
  { hreflang: "en", prefix: "" },
  { hreflang: "ckb", prefix: "/ku" },
  { hreflang: "ar", prefix: "/ar" },
];
const inLanguage = (path: string, prefix: string) =>
  prefix ? (path === "/" ? prefix : prefix + path) : path;

export default defineEventHandler(async (event) => {
  type Range = { slug: string; products: string[] | null };
  let brands: { slug: string; categories: Range[] | null }[] = [];
  let posts: { slug: string; date?: string }[] = [];

  try {
    const query = `{
      "brands": *[_type == "brand" && defined(slug.current)] {
        "slug": slug.current,
        "categories": productCategories[defined(slug.current)] {
          "slug": slug.current,
          "products": products[defined(slug.current)].slug.current
        }
      },
      "posts": *[_type == "newsroomArticle" && defined(slug.current)] | order(date desc) { "slug": slug.current, date }
    }`;
    const data = await $fetch<{ result: { brands: typeof brands; posts: typeof posts } }>(
      SANITY_QUERY_URL,
      { query: { query } },
    );
    brands = data.result?.brands || [];
    posts = data.result?.posts || [];
  } catch {
    // If the content system cannot be reached, still serve the fixed pages.
  }

  const escape = (value: string) =>
    value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const entry = (path: string, lastmod?: string) =>
    `  <url><loc>${escape(SITE + path)}</loc>${lastmod ? `<lastmod>${escape(lastmod)}</lastmod>` : ""}</url>`;

  // One page listed once per language, each entry naming the others.
  const inEveryLanguage = (path: string) => {
    const alternates = [...languages, { hreflang: "x-default", prefix: "" }]
      .map(
        (language) =>
          `<xhtml:link rel="alternate" hreflang="${language.hreflang}" href="${escape(SITE + inLanguage(path, language.prefix))}"/>`,
      )
      .join("");
    return languages.map(
      (language) =>
        `  <url><loc>${escape(SITE + inLanguage(path, language.prefix))}</loc>${alternates}</url>`,
    );
  };
  const translatedEntries = translatedPages.flatMap(inEveryLanguage);

  // A post that has a Kurdish and an Arabic version is listed in all three
  // languages, each naming the others. Any other post is listed once.
  const postEntries = (post: { slug: string; date?: string }) => {
    const path = `/newsroom/${post.slug}`;
    const translations = newsTranslations as Record<string, Record<string, unknown>>;
    if (!translations.ckb?.[post.slug] || !translations.ar?.[post.slug]) return [entry(path, post.date)];
    const alternates = [...languages, { hreflang: "x-default", prefix: "" }]
      .map(
        (language) =>
          `<xhtml:link rel="alternate" hreflang="${language.hreflang}" href="${escape(SITE + inLanguage(path, language.prefix))}"/>`,
      )
      .join("");
    return languages.map(
      (language) =>
        `  <url><loc>${escape(SITE + inLanguage(path, language.prefix))}</loc>${post.date ? `<lastmod>${escape(post.date)}</lastmod>` : ""}${alternates}</url>`,
    );
  };

  const lines = [
    ...translatedEntries,
    ...fixedPages.map((path) => entry(path)),
    // Each brand, then its product ranges that have products, then the products.
    ...brands.flatMap((brand) => [
      ...(translatedBrands.includes(brand.slug)
        ? inEveryLanguage(`/brands/${brand.slug}`)
        : [entry(`/brands/${brand.slug}`)]),
      ...(brand.categories || [])
        .filter((range) => range.products?.length)
        .flatMap((range) => [
          entry(`/brands/${brand.slug}/${range.slug}`),
          ...(range.products || []).map((product) =>
            entry(`/brands/${brand.slug}/${range.slug}/${product}`),
          ),
        ]),
    ]),
    ...posts.flatMap((post) => postEntries(post)),
  ];

  setHeader(event, "content-type", "application/xml; charset=utf-8");
  setHeader(event, "cache-control", "public, max-age=3600");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${lines.join("\n")}\n</urlset>\n`;
});
