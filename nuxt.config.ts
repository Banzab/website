import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  fonts: {
    families: [
      { name: "Poppins", provider: "google", weights: [300, 400, 500] },
      // Arabic and Kurdish text. Its file is in public/fonts and declared in
      // main.css, so the font tool is told to leave it alone.
      { name: "Noto Kufi Arabic", provider: "none" },
    ],
  },
  runtimeConfig: {
    gmailAppPassword: process.env.GMAIL_APP_PASSWORD || "",
    gmailUser: process.env.GMAIL_USER || "",
    // Turns the gift card balance check on. Only yes or no reaches the browser;
    // the key itself is read in server/api/gift-card-balance.post.ts.
    public: { giftCardBalance: Boolean(process.env.PRIME_GIFT_CARD_KEY) },
  },
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
      // Proves ownership of the site to Google Search Console. The code is not
      // a secret; it is set as GOOGLE_SITE_VERIFICATION in the hosting settings.
      meta: process.env.GOOGLE_SITE_VERIFICATION
        ? [{ name: "google-site-verification", content: process.env.GOOGLE_SITE_VERIFICATION }]
        : [],      // Visitor statistics (Vercel Web Analytics): page views, where visitors
      // come from, and the actions recorded in app/plugins/measure.client.js.
      // It sets no cookies. The first line holds any action recorded before
      // the script has loaded.
      script: [
        {
          key: "visitor-statistics-queue",
          innerHTML: "window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };",
        },
        { key: "visitor-statistics", src: "/_vercel/insights/script.js", defer: true },
      ],
    },
  },
  // Smoothie Season gift card page (static file in public/brands/smoothie-season/gift-card/).
  // The printed gift card QR codes open /gift-card, so send them to the page.
  routeRules: {
    // Photos are kept by the visitor's browser for a day and shown at once from
    // there, then checked in the background for up to a week. Without this the
    // browser asked the server about every photo on every page view before
    // showing it. A photo replaced under the same name can take a day to change.
    "/photos/**": {
      headers: { "cache-control": "public, max-age=86400, stale-while-revalidate=604800" },
    },
    // The file name carries the font's version, so it can be kept for a year.
    "/fonts/**": {
      headers: { "cache-control": "public, max-age=31536000, immutable" },
    },
    "/topo.svg": {
      headers: { "cache-control": "public, max-age=86400, stale-while-revalidate=604800" },
    },
    "/gift-card": {
      redirect: { to: "/brands/smoothie-season/gift-card/", statusCode: 302 },
    },
  },
  // Every page also exists under /ku (Kurdish) and /ar (Arabic). The same page
  // file serves all three; it reads its language from the address
  // (see app/utils/locales.js).
  hooks: {
    "pages:extend"(pages) {
      const prefixes = ["/ku", "/ar"];
      const originals = [...pages];
      for (const prefix of prefixes) {
        for (const page of originals) {
          pages.push({
            ...page,
            name: `${page.name}___${prefix.slice(1)}`,
            path: page.path === "/" ? prefix : `${prefix}${page.path}`,
          });
        }
      }
    },
  },
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
  },
  modules: [
    "@nuxt/content",
    "@nuxt/fonts",
    "@nuxt/icon",
    "@nuxt/image",
    "@nuxt/scripts",
  ],
});
