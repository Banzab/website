// The languages the site is published in, and the helpers that turn an
// address into the same page in another language.
//
// English has no prefix (/brands). Kurdish and Arabic pages live under /ku and
// /ar (/ku/brands, /ar/brands). The routes are created in nuxt.config.ts.
import { newsTranslations } from "~/locales/news";

export const LOCALES = [
  { code: "en", prefix: "", hreflang: "en", label: "English", dir: "ltr" },
  { code: "ckb", prefix: "/ku", hreflang: "ckb", label: "کوردی", dir: "rtl", ogLocale: "ckb_IQ" },
  { code: "ar", prefix: "/ar", hreflang: "ar", label: "العربية", dir: "rtl", ogLocale: "ar_IQ" },
];

// Pages whose text is translated. Every other page (a brand's range and
// product pages, the privacy notice) shows its English text under /ku and /ar.
// A news post counts as translated in a language once it has an entry in
// app/locales/news.js.
export const TRANSLATED_PATHS = [
  "/",
  "/brands",
  "/franchising",
  "/newsroom",
  "/about",
  "/contact",
  "/brands/smoothie-season/gift-card",
];

// Brands whose own page (/brands/<brand>) has Kurdish and Arabic words in
// app/locales/brandPages.js.
export const TRANSLATED_BRANDS = ["smoothie-season", "gravaa", "pyarra"];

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
  if (TRANSLATED_PATHS.includes(bare)) return true;
  const brand = /^\/brands\/([^/]+)$/.exec(bare);
  if (brand) return TRANSLATED_BRANDS.includes(brand[1]);
  const post = /^\/newsroom\/(.+)$/.exec(bare);
  return Boolean(post && newsTranslations[matchLocale(path).code]?.[post[1]]);
}

// A news post that exists in every language of the site.
export function isNewsPostInAllLanguages(slug) {
  return LOCALES.every((locale) => locale.code === "en" || newsTranslations[locale.code]?.[slug]);
}

// The other-language links search engines expect for a translated page.
export function localeAlternates(path) {
  return [
    ...LOCALES.map((locale) => ({ hreflang: locale.hreflang, path: withLocale(path, locale.code) })),
    { hreflang: "x-default", path: withLocale(path, "en") },
  ];
}
