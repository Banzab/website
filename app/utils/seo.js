// The same search and sharing tags for every page, from a title, a description and a path.
export const SITE_URL = "https://www.banzab.com";
// The picture shown when a page is shared as a link. The number makes apps that
// keep old previews (WhatsApp, LinkedIn) fetch the picture again after it changes.
const DEFAULT_IMAGE = `${SITE_URL}/og-banzab.png?v=2`;

// `alternates` lists the same page in other languages: [{ hreflang, path }].
// `type` is "website" or "article". `noindex` keeps a page out of search results.
export function pageHead({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
  type = "website",
  alternates = [],
  ogLocale = "",
  noindex = false,
}) {
  const url = `${SITE_URL}${path}`;
  const meta = [
    { name: "description", content: description },
    { property: "og:type", content: type },
    { property: "og:site_name", content: "Banzab Co." },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { name: "twitter:card", content: "summary_large_image" },
  ];
  if (ogLocale) meta.push({ property: "og:locale", content: ogLocale });
  if (noindex) meta.push({ name: "robots", content: "noindex" });
  return {
    title,
    link: [
      { rel: "canonical", href: url },
      ...alternates.map((alternate) => ({
        rel: "alternate",
        hreflang: alternate.hreflang,
        href: `${SITE_URL}${alternate.path}`,
      })),
    ],
    meta,
  };
}

// Tags for an address that has no page behind it.
export function missingPageHead() {
  return {
    title: "Page not found | Banzab Co.",
    meta: [{ name: "robots", content: "noindex" }],
  };
}

// Structured data for search engines, as a script entry for useHead.
export function jsonLd(data) {
  return {
    type: "application/ld+json",
    innerHTML: JSON.stringify({ "@context": "https://schema.org", ...data }),
  };
}

// The trail from the home page to this page: [{ name, path }].
export function breadcrumbLd(items) {
  return jsonLd({
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  });
}

// Banzab Co. as the publisher or owner named in other structured data.
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
