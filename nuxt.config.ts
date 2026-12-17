import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  fonts: {
    families: [{ name: "Poppins", provider: "google", weights: [300, 400, 500] }],
  },
  runtimeConfig: {
    gmailAppPassword: process.env.GMAIL_APP_PASSWORD || "",
    gmailUser: process.env.GMAIL_USER || "",
  },
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
    },
  },
  // Smoothie Season gift card page (static file in public/brands/smoothie-season/gift-card/).
  // The printed gift card QR codes open /gift-card, so send them to the page.
  routeRules: {
    "/gift-card": {
      redirect: { to: "/brands/smoothie-season/gift-card/", statusCode: 302 },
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
