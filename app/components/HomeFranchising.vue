<template>
  <section class="section-sheet">
    <div class="bg-gray-900 text-white">
      <div class="py-24 md:py-28 lg:py-32">
        <div class="max-w-3xl mx-auto px-6 md:px-8 text-center">
          <p
            class="text-xs uppercase tracking-[0.15em] text-white/50 font-medium mb-6"
          >
          {{ F.eyebrow ?? "Franchising" }}
        </p>
          <h2
            class="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight leading-tight mb-6"
          >
          {{ F.heading ?? "Smoothie Season is ready for new cities." }}
        </h2>
          <p
            class="text-base md:text-lg text-white/70 font-light leading-relaxed max-w-xl mx-auto mb-10"
          >
            <template v-if="F.text">{{ F.text }}</template>
          <template v-else>We have an operating model we can teach. You bring local knowledge,
            capital and a team that is present every day. We bring the brand,
            recipes, supply and training. Enquiries are welcome from Iraq and
            abroad.</template>
          </p>
          <NuxtLink
            :to="$lp('/franchising')"
            class="inline-block bg-brand-amber text-gray-900 px-8 py-3.5 text-sm font-medium hover:brightness-95 transition rounded-full"
          >
            {{ F.cta ?? "See how it works" }}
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
const F = computed(() => home.value.franchise || {});
</script>
