<template>
  <div class="pt-14 md:pt-16">
    <!-- Header -->
    <div class="max-w-6xl mx-auto px-6 md:px-8 mb-14 md:mb-20">
      <h1>
        <span
          class="block text-xs uppercase tracking-[0.15em] text-gray-400 font-medium mb-5"
        >
          Banzab Co. brands · Smoothie Season, Gravaa and Pyarra
        </span>
        <span
          class="block text-4xl md:text-5xl lg:text-7xl font-light text-gray-900 tracking-tight leading-[1.05] mb-6"
        >
          Three brands.<br />One standard.
        </span>
      </h1>
      <p
        class="text-base md:text-lg text-gray-500 font-light leading-relaxed max-w-xl"
      >
        The café where you get your smoothie, the beans in its espresso machine
        and the snacks on its shelf all come from one company.
      </p>
    </div>

    <!-- Brands -->
    <div class="max-w-6xl mx-auto px-6 md:px-8 mb-16 md:mb-20">
      <div v-if="brandCards.length" class="space-y-8">
        <BrandCard
          v-for="(brand, index) in brandCards"
          :key="brand._id"
          :brand="brand"
          :number="String(index + 1).padStart(2, '0')"
          heading-tag="h2"
          detailed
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

    <!-- Work with us -->
    <div class="max-w-6xl mx-auto px-6 md:px-8 mb-16 md:mb-20">
      <div class="bg-gray-950 rounded-3xl p-10 md:p-14 lg:p-20 text-center">
        <h2
          class="text-3xl md:text-4xl font-light text-white tracking-tight mb-5 leading-tight"
        >
          Work with our brands.
        </h2>
        <p
          class="text-base text-gray-400 font-light leading-relaxed max-w-lg mx-auto mb-8"
        >
          Want to stock our products, serve our coffee, or bring Smoothie Season
          to your city? We would like to hear from you.
        </p>
        <div class="flex flex-wrap items-center justify-center gap-3">
          <NuxtLink
            to="/contact?type=franchising"
            class="inline-block bg-white text-gray-900 px-8 py-3.5 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors"
          >
            Franchising
          </NuxtLink>
          <NuxtLink
            to="/contact?type=partnerships"
            class="inline-block text-white border border-white/30 px-8 py-3.5 rounded-full text-sm font-medium hover:bg-white/10 hover:border-white/50 transition-all"
          >
            Partnerships &amp; supply
          </NuxtLink>
        </div>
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
