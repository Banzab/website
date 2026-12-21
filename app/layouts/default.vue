<template>
  <div class="min-h-screen bg-paper flex flex-col">
    <!-- Navigation -->
    <AppHeader />

    <!-- Main Content. Pages that are not translated yet keep their English
         text, left to right, under a short note in the visitor's language. -->
    <main
      class="flex-1"
      :class="{ 'pt-20': !isHomePage, 'script-arabic': rtl && isTranslated }"
      :dir="rtl && isTranslated ? 'rtl' : 'ltr'"
      :lang="isTranslated ? locale.hreflang : 'en'"
    >
      <p
        v-if="rtl && !isTranslated"
        class="script-arabic max-w-6xl mx-auto px-6 md:px-8 pt-8 -mb-6 text-sm font-light text-gray-500"
        dir="rtl"
        :lang="locale.hreflang"
      >
        {{ chrome.englishOnly }}
      </p>
      <slot />
    </main>

    <!-- Footer -->
    <AppFooter v-if="!isHomePage" />
  </div>
</template>

<script setup>
const { locale, rtl, barePath, isTranslated: translatedPath, text } = useLocale();

// The error page says so itself: its address is unknown, but its text is translated.
const forcedTranslated = inject("pageIsTranslated", false);
const isTranslated = computed(() => translatedPath.value || forcedTranslated);
const chrome = text("chrome");

// The home page ends with its own footer.
const isHomePage = computed(() => barePath.value === "/");

// The page's language and reading direction, for browsers and search engines.
// Kurdish and Arabic pages also ask for their font early, so the text does not
// change shape a moment after the page appears.
useHead(() => ({
  htmlAttrs: { lang: locale.value.hreflang, dir: locale.value.dir },
  link:
    locale.value.dir === "rtl"
      ? [
          {
            key: "arabic-script-font",
            rel: "preload",
            as: "font",
            type: "font/woff2",
            href: "/fonts/noto-kufi-arabic-5.3.1.woff2",
            crossorigin: "anonymous",
          },
        ]
      : [],
}));
</script>
