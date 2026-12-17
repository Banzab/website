// The list of pages for search engines, built from the fixed pages plus every
// brand, product range, product and news post in the content system.
const SITE = "https://www.banzab.com";
const SANITY_QUERY_URL =
  "https://phie67rt.apicdn.sanity.io/v2024-01-01/data/query/production";

const fixedPages = ["/", "/brands", "/newsroom", "/about", "/contact", "/privacy", "/brands/smoothie-season/gift-card/"];

// The franchising page exists in three languages. Each version lists the others,
// so search engines show the right one to each reader.
const franchisePages = [
  { hreflang: "en", path: "/franchising" },
  { hreflang: "ckb", path: "/ku/franchising" },
  { hreflang: "ar", path: "/ar/franchising" },
];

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

  const alternates = [
    ...franchisePages,
    { hreflang: "x-default", path: "/franchising" },
  ]
    .map(
      (page) =>
        `<xhtml:link rel="alternate" hreflang="${page.hreflang}" href="${escape(SITE + page.path)}"/>`,
    )
    .join("");

  const lines = [
    ...fixedPages.map((path) => entry(path)),
    ...franchisePages.map(
      (page) => `  <url><loc>${escape(SITE + page.path)}</loc>${alternates}</url>`,
    ),
    // Each brand, then its product ranges that have products, then the products.
    ...brands.flatMap((brand) => [
      entry(`/brands/${brand.slug}`),
      ...(brand.categories || [])
        .filter((range) => range.products?.length)
        .flatMap((range) => [
          entry(`/brands/${brand.slug}/${range.slug}`),
          ...(range.products || []).map((product) =>
            entry(`/brands/${brand.slug}/${range.slug}/${product}`),
          ),
        ]),
    ]),
    ...posts.map((post) => entry(`/newsroom/${post.slug}`, post.date)),
  ];

  setHeader(event, "content-type", "application/xml; charset=utf-8");
  setHeader(event, "cache-control", "public, max-age=3600");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${lines.join("\n")}\n</urlset>\n`;
});
