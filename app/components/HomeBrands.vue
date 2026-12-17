<template>
  <section class="section-sheet">
    <div class="bg-white">
      <div class="py-24 md:py-28 lg:py-32">
        <div class="max-w-6xl mx-auto px-6 md:px-8">
          <!-- Header -->
          <div class="text-center mb-16 md:mb-24">
            <p
              class="text-xs uppercase tracking-[0.15em] text-gray-400 font-medium mb-6"
            >
              {{ data?.brandsEyebrow || "Brands" }}
            </p>
            <h2
              class="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight text-gray-900 mb-5 leading-tight"
            >
              {{ data?.brandsHeading || "Three brands. One standard." }}
            </h2>
            <p
              class="text-base text-gray-500 font-light leading-relaxed max-w-xl mx-auto"
            >
              {{
                data?.brandsSubtitle ||
                "The café where you get your smoothie, the beans in its espresso machine and the snacks on its shelf all come from one company."
              }}
            </p>
          </div>

          <!-- Brand cards -->
          <div v-if="brandCards.length" class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <BrandCard
              v-for="brand in brandCards"
              :key="brand._id"
              :brand="brand"
            show-logo
          />
          </div>

          <!-- View All -->
          <div class="text-center mt-12">
            <NuxtLink
              :to="$lp('/brands')"
              class="inline-flex items-center gap-3 text-sm font-medium text-gray-900 hover:text-gray-500 transition-colors"
            >
              <span>{{ L.viewAllBrands ?? "View all brands" }}</span>
              <svg
                class="w-4 h-4 rtl:rotate-180"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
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
    </div>
  </section>
</template>

<script setup>
import { useSanityQuery } from "~/composables/useSanity";
import { presentBrands } from "~/utils/brands";

defineProps({
  data: { type: Object, default: null },
});

const { data: companies } = await useSanityQuery(
  "home-brands",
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

const { text } = useLocale();
const L = text("home");
const cardText = text("brands");
const brandCards = computed(() => presentBrands(companies.value, cardText.value.cards));
</script>
