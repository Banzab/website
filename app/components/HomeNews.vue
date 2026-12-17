<template>
  <section v-if="articles?.length" class="section-sheet">
    <div class="bg-stone-50">
      <div class="py-24 md:py-28 lg:py-32">
        <div class="max-w-6xl mx-auto px-6 md:px-8">
          <!-- Header -->
          <div class="text-center mb-12 md:mb-16">
            <p
              class="text-xs uppercase tracking-[0.15em] text-gray-400 font-medium mb-6"
            >
            {{ N.eyebrow ?? "Newsroom" }}
          </p>
            <h2
              class="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight text-gray-900 leading-tight"
            >
            {{ N.heading ?? "Latest from Banzab." }}
          </h2>
          </div>

          <!-- Posts -->
          <div
            class="grid grid-cols-1 gap-8"
            :class="
              articles.length === 1
                ? 'max-w-xl mx-auto'
                : articles.length === 2
                  ? 'md:grid-cols-2 max-w-4xl mx-auto'
                  : 'md:grid-cols-2 lg:grid-cols-3'
            "
          >
            <NewsCard
              v-for="article in articles"
              :key="article._id"
              :article="article"
            />
          </div>

          <!-- Link -->
          <div class="text-center mt-12">
            <NuxtLink
              :to="$lp('/newsroom')"
              class="inline-flex items-center gap-3 text-sm font-medium text-gray-900 hover:text-gray-500 transition-colors"
            >
              <span>{{ N.all ?? "All news" }}</span>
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
import { NEWS_CARD_FIELDS } from "~/utils/news";

const { data: articles } = await useSanityQuery(
  "home-news",
  `*[_type == "newsroomArticle"] | order(date desc) [0...3] { ${NEWS_CARD_FIELDS} }`,
);

// Kurdish and Arabic words for this section, when the page is in one of them.
const { text } = useLocale();
const home = text("home");
const N = computed(() => home.value.news || {});
</script>
