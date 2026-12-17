// The same search and sharing tags for every page, from a title, a description and a path.
export function pageHead({ title, description, path }) {
  const url = `https://www.banzab.com${path}`;
  return {
    title,
    link: [{ rel: "canonical", href: url }],
    meta: [
      { name: "description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Banzab Co." },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: "https://www.banzab.com/og-banzab.png" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
