import { localeFromPath, withLocale } from "~/utils/locales";

// Makes $lp('/brands') available in every template: the same site path in the
// language the visitor is reading (/brands, /ku/brands or /ar/brands).
export default defineNuxtPlugin((nuxtApp) => {
  const router = useRouter();
  nuxtApp.vueApp.config.globalProperties.$lp = (path) =>
    withLocale(path, localeFromPath(router.currentRoute.value.path).code);
});
