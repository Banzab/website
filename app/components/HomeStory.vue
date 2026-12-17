<template>
  <section class="section-sheet">
    <div class="bg-white">
      <div class="py-24 md:py-28 lg:py-32">
        <div class="max-w-3xl mx-auto px-6 md:px-8 text-center">
          <p
            class="text-xs uppercase tracking-[0.15em] text-gray-400 font-medium mb-6"
          >
          {{ S.eyebrow ?? "Our story" }}
        </p>
          <h2
            class="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight text-gray-900 leading-tight mb-6"
          >
          {{ S.heading ?? "A hill above the Great Zab." }}
        </h2>
          <p
            class="text-base md:text-lg text-gray-500 font-light leading-relaxed max-w-xl mx-auto mb-10"
          >
            <template v-if="S.text">{{ S.text }}</template>
          <template v-else>“Ban” means top. “Zab” is the Great Zab, the river below Wsumalian,
            our founder’s village on the outskirts of Erbil. The company is
            named after the hill that looks over that water.</template>
          </p>
          <NuxtLink
            :to="$lp('/about')"
            class="inline-flex items-center gap-3 text-sm font-medium text-gray-900 hover:text-gray-500 transition-colors"
          >
            <span>{{ S.cta ?? "Read our story" }}</span>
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
  </section>
</template>

<script setup>
// Kurdish and Arabic words for this section, when the page is in one of them.
const { text } = useLocale();
const home = text("home");
const S = computed(() => home.value.story || {});
</script>
