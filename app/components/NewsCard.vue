<template>
  <NuxtLink
    :to="$lp(`/newsroom/${article.slug?.current}`)"
    class="group flex h-full overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-gray-400 hover:shadow-xl hover:shadow-gray-200/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
    :class="featured ? 'flex-col md:flex-row' : 'flex-col'"
  >
    <!-- Picture -->
    <div
      class="relative overflow-hidden flex-shrink-0"
      :class="[
        tile.background,
        featured
          ? 'aspect-video md:aspect-auto md:w-[55%] md:min-h-[380px]'
          : 'aspect-video',
      ]"
    >
      <img
        v-if="showPicture"
        ref="pictureElement"
        :src="pictureUrl"
        :alt="cover.kind === 'image' ? shown.coverImage?.alt || '' : ''"
        loading="lazy"
        class="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        @error="pictureFailed = true"
        @load="checkPicture"
      />

      <!-- A post with no photo gets its own drawing, with its category over it -->
      <NewsIllustration
        v-if="!showPicture"
        :seed="article.slug?.current || article._id || article.title"
        :theme="tile.theme"
      />
      <div
        v-if="!showPicture"
        class="absolute inset-0 flex flex-col justify-between p-6 md:p-7"
        :class="tile.text"
      >
        <span class="text-[11px] font-medium uppercase tracking-[0.15em] opacity-60" dir="ltr">
          Banzab Co.
        </span>
        <span
          class="font-light tracking-tight"
          :class="featured ? 'text-3xl md:text-5xl' : 'text-2xl md:text-3xl'"
        >
          {{ categoryLabel || (N.news ?? "News") }}
        </span>
      </div>

      <!-- Video badge -->
      <span
        v-if="cover.kind === 'video'"
        class="absolute inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-gray-900 shadow"
        :class="showPicture ? 'bottom-4 start-4' : 'top-4 end-4'"
      >
        <svg class="h-3 w-3" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M8 5.14v13.72L19 12 8 5.14z" />
        </svg>
        {{ N.video ?? "Video" }}
      </span>
    </div>

    <!-- Text -->
    <div
      class="flex flex-1 flex-col"
      :class="featured ? 'p-7 md:p-10 lg:p-12 md:justify-center' : 'p-6 md:p-7'"
    >
      <div class="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2">
        <span
          v-if="article.category"
          class="rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.1em] text-gray-600"
        >
          {{ categoryLabel }}
        </span>
        <time
          :datetime="article.date"
          class="text-[11px] font-medium uppercase tracking-[0.12em] text-gray-400"
        >
          {{ formatNewsDate(article.date, N.months) }}
        </time>
      </div>

      <component
        :is="headingTag"
        class="mb-3 font-light leading-snug tracking-tight text-gray-900 decoration-1 underline-offset-4 group-hover:underline"
        :class="featured ? 'text-2xl md:text-3xl lg:text-4xl' : 'text-xl md:text-2xl'"
      >
        {{ shown.title }}
      </component>

      <p
        class="text-sm font-light leading-relaxed text-gray-500"
        :class="featured ? 'md:text-base' : 'line-clamp-3'"
      >
        {{ shown.description }}
      </p>

      <span
        class="inline-flex items-center gap-2 pt-6 text-sm font-medium text-gray-900"
        :class="featured ? '' : 'mt-auto'"
      >
        {{ cover.kind === "video" ? (N.watch ?? "Watch and read") : (N.read ?? "Read article") }}
        <svg
          class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180"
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
      </span>
    </div>
  </NuxtLink>
</template>

<script setup>
import { urlFor } from "~/utils/sanity";
import { formatNewsDate, newsCover, localizeNewsCard } from "~/utils/news";

const props = defineProps({
  // A post fetched with NEWS_CARD_FIELDS.
  article: { type: Object, required: true },
  // Large side-by-side layout for the lead story.
  featured: { type: Boolean, default: false },
  headingTag: { type: String, default: "h3" },
});

// Labels in the page's language, and the post's heading and summary when the
// post has been translated into it.
const { text, locale } = useLocale();
const N = text("newsroom");
const shown = computed(() => localizeNewsCard(props.article, locale.value.code));
const categoryLabel = computed(
  () => N.value.categories?.[props.article.category] ?? props.article.category,
);

const pictureFailed = ref(false);
const pictureElement = ref(null);

// A video's cover comes from YouTube in full size. For a video that has no
// full-size cover, YouTube answers with a tiny grey placeholder instead; that,
// like any picture that fails to load, is replaced by the post's drawing
// rather than shown blurred or broken.
function checkPicture() {
  const img = pictureElement.value;
  if (!img || !img.complete) return;
  const tooSmall = cover.value.kind === "video" && img.naturalWidth < 640;
  if (img.naturalWidth === 0 || tooSmall) pictureFailed.value = true;
}
// A picture can finish (or fail) before the page becomes interactive, in which
// case its events are missed. Check once on arrival.
onMounted(checkPicture);

const cover = computed(() => newsCover(props.article));

const pictureUrl = computed(() => {
  if (cover.value.kind === "image") {
    return urlFor(cover.value.image)
      .width(props.featured ? 1400 : 900)
      .height(props.featured ? 900 : 506)
      .fit("crop")
      .auto("format")
      .url();
  }
  return cover.value.kind === "video" ? cover.value.src : null;
});
const showPicture = computed(() => Boolean(pictureUrl.value) && !pictureFailed.value);

// Colours for a card with no photo, one set per category.
const tiles = {
  "Company News": { background: "bg-gray-900", text: "text-white", theme: "dark" },
  "Brand Updates": { background: "bg-stone-200", text: "text-gray-900", theme: "stone" },
  Insights: { background: "bg-slate-700", text: "text-white", theme: "slate" },
  "Press Release": { background: "bg-stone-100", text: "text-gray-900", theme: "light" },
};
const tile = computed(
  () => tiles[props.article.category] || tiles["Company News"],
);
</script>
