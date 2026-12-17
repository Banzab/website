<template>
  <div class="pt-14 md:pt-16">
    <PageHeader :eyebrow="L.eyebrow ?? 'Our brands'">
      <template #title>{{ L.title1 ?? "Three brands." }}<br />{{ L.title2 ?? "One standard." }}</template>
    </PageHeader>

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
        {{ L.unavailable ?? "Our brand pages are not available right now. Please try again in a moment, or" }}
        <NuxtLink :to="$lp('/contact')" class="underline text-gray-900"
          >{{ L.unavailableLink ?? "get in touch" }}</NuxtLink>.
      </p>
    </div>

    <PageClosing
      :text="L.closingText ?? 'Want to stock our products, serve our coffee, or bring Smoothie Season to your city?'"
      :links="[
        { label: L.franchising ?? 'Franchising', to: '/franchising' },
        { label: L.getInTouch ?? 'Get in touch', to: '/contact' },
      ]"
    />
  </div>
</template>

<script setup>
import { useSanityQuery } from "~/composables/useSanity";
import { presentBrands } from "~/utils/brands";

const { text, localizedHead } = useLocale();
const L = text("brands");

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

const brandCards = computed(() => presentBrands(companies.value, L.value.cards));

useHead(() => ({
  ...localizedHead({
    title: L.value.seoTitle ?? pageTitle,
    description: L.value.seoDescription ?? pageDescription,
    path: "/brands",
  }),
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
}));
</script>
