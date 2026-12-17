import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  fonts: {
    families: [{ name: "Poppins", provider: "google", weights: [300, 400, 500] }],
  },
  runtimeConfig: {
    gmailAppPassword: process.env.GMAIL_APP_PASSWORD || "",
  },
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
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
