<template>
  <div class="pt-14 md:pt-16">
    <!-- Header -->
    <div class="max-w-6xl mx-auto px-6 md:px-8 mb-10 md:mb-14">
      <h1>
        <span
          class="block text-xs uppercase tracking-[0.15em] text-gray-400 font-medium mb-5"
        >
          Our brands
        </span>
        <span
          class="block text-4xl md:text-5xl lg:text-7xl font-light text-gray-900 tracking-tight leading-[1.05]"
        >
          Three brands.<br />One standard.
        </span>
      </h1>
    </div>

    <!-- Brands -->
    <div class="max-w-6xl mx-auto px-6 md:px-8 mb-14 md:mb-20">
      <div v-if="brandCards.length" class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        <BrandCard
          v-for="(brand, index) in brandCards"
          :key="brand._id"
          :brand="brand"
          :size="index === 0 ? 'feature' : 'half'"
          :class="index === 0 ? 'md:col-span-2' : ''"
          heading-tag="h2"
          show-logo
        />
      </div>

      <!-- Shown only if the brand list cannot be loaded -->
      <p v-else class="py-20 text-center text-gray-500 font-light">
        Our brand pages are not available right now. Please try again in a
        moment, or
        <NuxtLink to="/contact" class="underline text-gray-900"
          >get in touch</NuxtLink
        >.
      </p>
    </div>

    <!-- One quiet line for people who want to work with a brand -->
    <div class="max-w-6xl mx-auto px-6 md:px-8 mb-16 md:mb-24">
      <div
        class="border-t border-gray-200 pt-8 md:pt-10 flex flex-col md:flex-row md:items-center md:justify-between gap-5"
      >
        <p class="text-base md:text-lg text-gray-500 font-light max-w-xl">
          Want to stock our products, serve our coffee, or bring Smoothie Season
          to your city?
        </p>
        <NuxtLink
          to="/contact"
          class="inline-flex items-center gap-3 text-sm font-medium text-gray-900 hover:text-gray-500 transition-colors flex-shrink-0"
        >
          <span>Get in touch</span>
          <svg
            class="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="1.5"
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useSanityQuery } from "~/composables/useSanity";
import { presentBrands } from "~/utils/brands";

const pageTitle = "Our Brands: Smoothie Season, Gravaa and Pyarra | Banzab Co.";
const pageDescription =
  "Banzab builds and runs three food and beverage brands from Erbil: Smoothie Season cafés, Gravaa coffee and matcha, and Pyarra packaged snacks.";

const { data: companies } = await useSanityQuery(
  "brands-list",
  `*[_type == "brand"] | order(sortOrder asc) {
    _id,
    name,
    slug,
    tagline,
    category,
    founded,
    logo,
    cardImage,
    cardColor,
    cardOverlayIntensity
  }`,
);

const brandCards = computed(() => presentBrands(companies.value));

useHead({
  title: pageTitle,
  link: [{ rel: "canonical", href: "https://www.banzab.com/brands" }],
  meta: [
    { name: "description", content: pageDescription },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Banzab Co." },
    { property: "og:title", content: pageTitle },
    { property: "og:description", content: pageDescription },
    { property: "og:url", content: "https://www.banzab.com/brands" },
    { property: "og:image", content: "https://www.banzab.com/og-banzab.png" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
  script: [
    {
      type: "application/ld+json",
      innerHTML: computed(() =>
        JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Banzab Co. brands",
          itemListElement: brandCards.value.map((brand, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: brand.displayName,
            url: `https://www.banzab.com/brands/${brand.slug.current}`,
          })),
        }),
      ),
    },
  ],
});
</script>
