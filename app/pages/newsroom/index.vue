<template>
  <div class="pt-14 md:pt-16">
    <!-- Header -->
    <div class="max-w-6xl mx-auto px-6 md:px-8 mb-10 md:mb-14">
      <h1
        class="text-4xl md:text-5xl lg:text-7xl font-light text-gray-900 tracking-tight leading-[1.05] mb-6"
      >
        Newsroom
      </h1>
      <p
        class="text-base md:text-lg text-gray-500 font-light leading-relaxed max-w-xl"
      >
        News from Banzab Co. and its brands: Smoothie Season, Gravaa and
        Pyarra.
      </p>
    </div>

    <div class="max-w-6xl mx-auto px-6 md:px-8 mb-16 md:mb-20">
      <!-- Nothing published -->
      <p
        v-if="!allArticles.length"
        class="py-20 text-center text-gray-500 font-light"
      >
        There are no posts to show right now. Please check back soon.
      </p>

      <template v-else>
        <!-- Filter by category -->
        <div
          v-if="categories.length > 1"
          class="mb-8 md:mb-10 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter posts by category"
        >
          <button
            v-for="option in ['All', ...categories]"
            :key="option"
            type="button"
            class="rounded-full border px-4 py-2 text-sm font-medium transition-colors"
            :class="
              activeCategory === option
                ? 'border-gray-900 bg-gray-900 text-white'
                : 'border-gray-200 bg-white text-gray-600 hover:border-gray-900 hover:text-gray-900'
            "
            :aria-pressed="activeCategory === option"
            @click="activeCategory = option"
          >
            {{ option }}
          </button>
        </div>

        <!-- Lead story -->
        <NewsCard
          v-if="leadArticle"
          :article="leadArticle"
          heading-tag="h2"
          featured
          class="mb-8"
        />

        <!-- Other stories -->
        <div
          v-if="gridArticles.length"
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <NewsCard
            v-for="article in gridArticles"
            :key="article._id"
            :article="article"
            heading-tag="h2"
          />
        </div>
      </template>
    </div>

    <!-- Press contact -->
    <div class="max-w-6xl mx-auto px-6 md:px-8 mb-16 md:mb-20">
      <div
        class="rounded-3xl bg-stone-50 p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
      >
        <div>
          <h2
            class="text-2xl md:text-3xl font-light text-gray-900 tracking-tight mb-2"
          >
            Press and media
          </h2>
          <p class="text-sm md:text-base text-gray-500 font-light leading-relaxed max-w-lg">
            For interviews, brand assets and press questions, write to us. We
            usually reply within 2 to 3 hours, Sunday to Thursday.
          </p>
        </div>
        <div class="flex flex-wrap gap-3 flex-shrink-0">
          <a
            href="mailto:contact@banzab.com"
            class="inline-block bg-gray-900 text-white px-6 py-3 text-sm font-medium hover:bg-gray-800 transition-colors rounded-full"
          >
            contact@banzab.com
          </a>
          <a
            href="https://wa.me/9647504005558"
            target="_blank"
            rel="noopener"
            class="inline-block border border-gray-300 text-gray-900 px-6 py-3 text-sm font-medium hover:border-gray-900 transition-colors rounded-full"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useSanityQuery } from "~/composables/useSanity";
import { NEWS_CARD_FIELDS } from "~/utils/news";

const pageTitle = "Newsroom | Banzab Co.";
const pageDescription =
  "News from Banzab Co. and its brands: Smoothie Season, Gravaa and Pyarra. Openings, products, company updates and press contact.";

useHead({
  title: pageTitle,
  link: [{ rel: "canonical", href: "https://www.banzab.com/newsroom" }],
  meta: [
    { name: "description", content: pageDescription },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Banzab Co." },
    { property: "og:title", content: pageTitle },
    { property: "og:description", content: pageDescription },
    { property: "og:url", content: "https://www.banzab.com/newsroom" },
    { property: "og:image", content: "https://www.banzab.com/og-banzab.png" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});

const { data: articles } = await useSanityQuery(
  "newsroom-list",
  `*[_type == "newsroomArticle"] | order(date desc) { ${NEWS_CARD_FIELDS} }`,
);

const allArticles = computed(() => articles.value || []);

// Categories that actually have posts, in the order they first appear.
const categories = computed(() => [
  ...new Set(allArticles.value.map((article) => article.category).filter(Boolean)),
]);

const activeCategory = ref("All");

// With no filter the newest post leads; with a filter every match is a card.
const leadArticle = computed(() =>
  activeCategory.value === "All" ? allArticles.value[0] : null,
);
const gridArticles = computed(() =>
  activeCategory.value === "All"
    ? allArticles.value.slice(1)
    : allArticles.value.filter(
        (article) => article.category === activeCategory.value,
      ),
);
</script>
