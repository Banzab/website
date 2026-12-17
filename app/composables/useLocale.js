import { LOCALES, localeFromPath, stripLocale, withLocale, isTranslatedPath, localeAlternates } from "~/utils/locales";
import { pageHead } from "~/utils/seo";
import ckb from "~/locales/ckb";
import ar from "~/locales/ar";

const dictionaries = { ckb, ar };

// The language of the page being shown, worked out from its address.
//
// English text stays where it always was (in the pages and the content
// system). `text("home")` returns the Kurdish or Arabic words for a section,
// or an empty object in English, so a page writes:  L.heading ?? "English".
export function useLocale() {
  const route = useRoute();
  const locale = computed(() => localeFromPath(route.path));
  const rtl = computed(() => locale.value.dir === "rtl");

  // The same site path in the visitor's language.
  const lp = (path) => withLocale(path, locale.value.code);

  const text = (section) =>
    computed(() => dictionaries[locale.value.code]?.[section] || {});

  // Search tags for a translated page: its own address in this language, and
  // links to the other languages.
  const localizedHead = ({ path, ...rest }) =>
    pageHead({
      ...rest,
      path: lp(path),
      alternates: localeAlternates(path),
      ogLocale: locale.value.ogLocale || "",
    });

  return {
    locale,
    rtl,
    lp,
    text,
    localizedHead,
    // The path without its language part, e.g. to tell which page this is.
    barePath: computed(() => stripLocale(route.path)),
    isTranslated: computed(() => isTranslatedPath(route.path)),
    // Where the language button sends the visitor for each language.
    switchLinks: computed(() =>
      LOCALES.map((item) => ({
        ...item,
        to: withLocale(route.path, item.code) + route.fullPath.slice(route.path.length),
        current: item.code === locale.value.code,
      })),
    ),
  };
}
