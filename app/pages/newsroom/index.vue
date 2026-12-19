<template>
  <div class="pt-14 md:pt-16">
    <PageHeader
      :eyebrow="L.eyebrow ?? 'News'"
      :title="L.title ?? 'Newsroom'"
      :intro="pageIntro"
    />

    <div class="max-w-6xl mx-auto px-6 md:px-8 mb-16 md:mb-20">
      <!-- Nothing published -->
      <p
        v-if="!allArticles.length"
        class="py-20 text-center text-gray-500 font-light"
      >
        {{ L.empty ?? "There are no posts to show right now. Please check back soon." }}
      </p>

      <template v-else>
        <!-- Filter by category -->
        <div
          v-if="categories.length > 1"
          class="mb-8 md:mb-10 flex flex-wrap gap-2"
          role="group"
          :aria-label="L.filterLabel ?? 'Filter posts by category'"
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
            {{ option === "All" ? (L.all ?? "All") : (L.categories?.[option] ?? option) }}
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
            {{ L.pressHeading ?? "Press and media" }}
          </h2>
          <p class="text-sm md:text-base text-gray-500 font-light leading-relaxed max-w-lg">
            <template v-if="L.pressText">{{ L.pressText }}</template>
            <template v-else>For interviews, brand assets and press questions, write to us. We
            usually reply within 2 to 3 hours, Sunday to Thursday.</template>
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
            {{ chrome.whatsapp ?? "WhatsApp" }}
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useSanityQuery } from "~/composables/useSanity";
import { NEWS_CARD_FIELDS, hasNewsTranslation } from "~/utils/news";

const { text, locale, localizedHead } = useLocale();
const L = text("newsroom");
const chrome = text("chrome");

const pageTitle = "Newsroom | Banzab Co.";
const pageDescription =
  "News from Banzab Co. and its brands: Smoothie Season, Gravaa and Pyarra. Openings, products, company updates and press contact.";

useHead(() =>
  localizedHead({
    title: L.value.seoTitle ?? pageTitle,
    description: L.value.seoDescription ?? pageDescription,
    path: "/newsroom",
  }),
);

const { data: articles } = await useSanityQuery(
  "newsroom-list",
  `*[_type == "newsroomArticle"] | order(date desc) { ${NEWS_CARD_FIELDS} }`,
);

const allArticles = computed(() => articles.value || []);

// In Kurdish and Arabic the intro says so if any post is still English only.
const pageIntro = computed(() => {
  if (!L.value.intro) return "News from Banzab Co. and its brands: Smoothie Season, Gravaa and Pyarra.";
  const someEnglishOnly = allArticles.value.some(
    (article) => !hasNewsTranslation(article.slug?.current, locale.value.code),
  );
  return someEnglishOnly ? `${L.value.intro} ${L.value.someEnglishNote ?? L.value.englishNote}` : L.value.intro;
});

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
