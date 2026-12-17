<template>
  <section class="section-sheet">
    <div class="bg-white">
      <div class="py-24 md:py-28 lg:py-32">
        <div class="max-w-4xl mx-auto px-6 md:px-8">
          <div class="text-center mb-12 md:mb-16">
            <h2
              class="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight text-gray-900 leading-tight mb-5"
            >
              {{ data?.ctaHeading || "Let’s talk." }}
            </h2>

            <p
              class="text-base md:text-lg text-gray-500 font-light leading-relaxed max-w-xl mx-auto mb-8"
            >
              {{
                data?.ctaDescription ||
                "WhatsApp and email are the quickest ways to reach us. We usually reply within 2 to 3 hours, Sunday to Thursday, 9 am to 5 pm."
              }}
            </p>

            <!-- First two points of contact -->
            <div class="flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://wa.me/9647504005558"
                target="_blank"
                rel="noopener"
                class="inline-block bg-gray-900 text-white px-8 py-3.5 text-sm font-medium hover:bg-gray-800 transition-colors rounded-full"
              >
                {{ chrome.whatsapp ?? "WhatsApp" }} <span dir="ltr">+964 750 400 5558</span>
              </a>
              <a
                href="mailto:contact@banzab.com"
                class="inline-block border border-gray-300 text-gray-900 px-8 py-3.5 text-sm font-medium hover:border-gray-900 transition-colors rounded-full"
              >
                contact@banzab.com
              </a>
            </div>
          </div>

          <!-- Routes by reason -->
          <div
            class="grid grid-cols-1 md:grid-cols-3 border-t border-gray-200"
          >
            <NuxtLink
              v-for="route in routes"
              :key="route.title"
              :to="$lp(route.to)"
              class="group py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0 border-b md:border-b-0 md:border-r last:md:border-r-0 border-gray-200"
            >
              <h3
                class="text-xl font-light text-gray-900 tracking-tight mb-2 group-hover:text-gray-500 transition-colors"
              >
                {{ route.title }} {{ rtl ? '←' : '→' }}
              </h3>
              <p class="text-sm text-gray-500 font-light leading-relaxed">
                {{ route.text }}
              </p>
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  data: { type: Object, default: null },
});

const englishRoutes = [
  {
    title: "Franchising",
    text: "Bring Smoothie Season to your city.",
    to: "/franchising",
  },
  {
    title: "Partnerships & supply",
    text: "Stock Pyarra or serve Gravaa.",
    to: "/contact?type=partnerships",
  },
  {
    title: "Press & media",
    text: "Stories, interviews and brand assets.",
    to: "/contact?type=press",
  },
];

// Kurdish and Arabic words for the three routes, when the page is in one of them.
const { rtl, text } = useLocale();
const chrome = text("chrome");
const home = text("home");
const routes = computed(() =>
  englishRoutes.map((route, index) => ({ ...route, ...(home.value.cta?.routes?.[index] || {}) })),
);
</script>
