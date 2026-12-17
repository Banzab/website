// The languages the site is published in, and the helpers that turn an
// address into the same page in another language.
//
// English has no prefix (/brands). Kurdish and Arabic pages live under /ku and
// /ar (/ku/brands, /ar/brands). The routes are created in nuxt.config.ts.
export const LOCALES = [
  { code: "en", prefix: "", hreflang: "en", label: "English", dir: "ltr" },
  { code: "ckb", prefix: "/ku", hreflang: "ckb", label: "کوردی", dir: "rtl", ogLocale: "ckb_IQ" },
  { code: "ar", prefix: "/ar", hreflang: "ar", label: "العربية", dir: "rtl", ogLocale: "ar_IQ" },
];

// Pages whose text is translated. Every other page (a brand's own pages, news
// posts, the privacy notice) shows its English text under /ku and /ar.
export const TRANSLATED_PATHS = ["/", "/brands", "/franchising", "/newsroom", "/about", "/contact"];

function matchLocale(path) {
  return (
    LOCALES.find(
      (locale) =>
        locale.prefix && (path === locale.prefix || path.startsWith(`${locale.prefix}/`)),
    ) || LOCALES[0]
  );
}

// The language a path belongs to.
export function localeFromPath(path = "/") {
  return matchLocale(path);
}

// The path without its language prefix: /ku/brands -> /brands, /ar -> /.
export function stripLocale(path = "/") {
  const locale = matchLocale(path);
  if (!locale.prefix) return path || "/";
  return path.slice(locale.prefix.length) || "/";
}

// The same path in the given language. Outside links, mail links and anything
// that is not a site path come back unchanged.
export function withLocale(path, code) {
  if (typeof path !== "string" || !path.startsWith("/") || path.startsWith("//")) return path;
  const locale = LOCALES.find((item) => item.code === code) || LOCALES[0];
  const bare = stripLocale(path);
  if (!locale.prefix) return bare;
  return bare === "/" ? locale.prefix : `${locale.prefix}${bare}`;
}

export function isTranslatedPath(path = "/") {
  const bare = stripLocale(path).replace(/(.)\/$/, "$1");
  return TRANSLATED_PATHS.includes(bare);
}

// The other-language links search engines expect for a translated page.
export function localeAlternates(path) {
  return [
    ...LOCALES.map((locale) => ({ hreflang: locale.hreflang, path: withLocale(path, locale.code) })),
    { hreflang: "x-default", path: withLocale(path, "en") },
  ];
}
