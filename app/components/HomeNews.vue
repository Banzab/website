<template>
  <section v-if="articles?.length" class="section-sheet">
    <div class="bg-stone-50">
      <div class="py-24 md:py-28 lg:py-32">
        <div class="max-w-3xl mx-auto px-6 md:px-8">
          <!-- Header -->
          <div class="text-center mb-12 md:mb-16">
            <p
              class="text-xs uppercase tracking-[0.15em] text-gray-400 font-medium mb-6"
            >
              Newsroom
            </p>
            <h2
              class="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight text-gray-900 leading-tight"
            >
              Latest from Banzab.
            </h2>
          </div>

          <!-- Articles -->
          <div class="border-t border-gray-200">
            <NuxtLink
              v-for="article in articles"
              :key="article._id"
              :to="`/newsroom/${article.slug?.current}`"
              class="group block border-b border-gray-200 py-8 md:py-10"
            >
              <div class="flex items-center gap-3 mb-3">
                <time
                  :datetime="article.date"
                  class="text-[11px] uppercase tracking-[0.12em] text-gray-400 font-medium"
                >
                  {{ formatDate(article.date) }}
                </time>
                <span
                  v-if="article.category"
                  class="w-1 h-1 rounded-full bg-gray-300"
                ></span>
                <span
                  v-if="article.category"
                  class="text-[11px] uppercase tracking-[0.12em] text-gray-400 font-medium"
                >
                  {{ article.category }}
                </span>
              </div>
              <h3
                class="text-xl md:text-2xl font-light text-gray-900 tracking-tight leading-snug mb-2 group-hover:text-gray-500 transition-colors"
              >
                {{ article.title }}
              </h3>
              <p class="text-sm text-gray-500 font-light leading-relaxed">
                {{ article.description }}
              </p>
            </NuxtLink>
          </div>

          <!-- Link -->
          <div class="text-center mt-12">
            <NuxtLink
              to="/newsroom"
              class="inline-flex items-center gap-3 text-sm font-medium text-gray-900 hover:text-gray-500 transition-colors"
            >
              <span>All news</span>
              <svg
                class="w-4 h-4"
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

const { data: articles } = await useSanityQuery(
  "home-news",
  `*[_type == "newsroomArticle"] | order(date desc) [0...3] {
    _id,
    title,
    slug,
    description,
    date,
    category
  }`,
);

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
</script>
