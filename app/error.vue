<template>
  <NuxtLayout>
    <div class="pt-14 md:pt-16">
      <PageHeader
        :eyebrow="isMissing ? (E.missingEyebrow ?? 'Error 404 · Page not found') : (E.failEyebrow ?? 'Something went wrong')"
        :title="isMissing ? (E.missingTitle ?? 'This page is off the map.') : (E.failTitle ?? 'This page did not load.')"
        :intro="
          isMissing
            ? (E.missingIntro ?? 'The address may have changed, or the page may have been moved. These paths lead somewhere:')
            : (E.failIntro ?? 'Please try again in a moment. These paths still work:')
        "
      />
      <div class="max-w-6xl mx-auto px-6 md:px-8 mb-16 md:mb-24">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-gray-200">
          <a
            v-for="link in links"
            :key="link.href"
            :href="$lp(link.href)"
            class="group p-8 border-b border-r border-gray-200 hover:bg-stone-50 transition-colors"
          >
            <span class="block text-xl font-light text-gray-900 tracking-tight mb-2">
              {{ link.label }} {{ rtl ? '←' : '→' }}
            </span>
            <span class="block text-sm text-gray-500 font-light">{{ link.text }}</span>
          </a>
        </div>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup>
const props = defineProps({
  error: { type: Object, default: null },
});

const isMissing = computed(() => Number(props.error?.statusCode) === 404);

// Plain links: leaving the error page with a full page load clears the error.
const { rtl, text } = useLocale();
const E = text("error");
provide("pageIsTranslated", true);

const englishLinks = [
  { label: "Home", href: "/", text: "What Banzab is and who it is for." },
  { label: "Our brands", href: "/brands", text: "Smoothie Season, Gravaa and Pyarra." },
  { label: "Franchising", href: "/franchising", text: "Bring Smoothie Season to your city." },
  { label: "Contact", href: "/contact", text: "WhatsApp, email and our office." },
];
const links = computed(() =>
  englishLinks.map((link, index) => ({ ...link, ...(E.value.links?.[index] || {}) })),
);

useHead({
  title: computed(() =>
    isMissing.value ? "Page not found | Banzab Co." : "Something went wrong | Banzab Co.",
  ),
  meta: [{ name: "robots", content: "noindex" }],
});
</script>
