<template>
  <NuxtLink :to="$lp(`/brands/${brand.slug.current}`)" class="group block">
    <div
      class="relative rounded-3xl overflow-hidden"
      :class="heightClass"
      :style="brandCardBackground(brand)"
    >
      <!-- Photo -->
      <img
        v-if="brand.displayPhoto"
        :src="`/photos/${brand.displayPhoto}-1800.jpg`"
        :srcset="`/photos/${brand.displayPhoto}-900.jpg 900w, /photos/${brand.displayPhoto}-1800.jpg 1800w`"
        sizes="(min-width: 1280px) 1150px, 100vw"
        :alt="brand.displayName"
        loading="lazy"
        class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
      />
      <img
        v-else-if="brand.cardImage"
        :src="urlFor(brand.cardImage).width(1600).auto('format').url()"
        :alt="brand.displayName"
        loading="lazy"
        class="absolute inset-0 w-full h-full object-cover"
      />

      <!-- Soft glow when there is no photo -->
      <div v-else class="absolute inset-0 opacity-20">
        <div
          class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-white/5 blur-3xl"
        ></div>
      </div>

      <!-- Shade for readable text -->
      <div
        class="absolute inset-0"
        :style="brandCardOverlay(brand)"
      ></div>

      <div
        class="relative h-full flex flex-col justify-between p-8 md:p-10 lg:p-14"
        :class="heightClass"
      >
        <!-- Top: label and arrow -->
        <div class="flex items-center justify-between gap-4">
          <span
            class="text-[11px] uppercase tracking-[0.15em] text-white/70 font-medium"
          >
            {{ brand.displayLabel }}
          </span>
          <div
            class="w-12 h-12 flex-shrink-0 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 transition-colors"
          >
            <svg
              class="w-5 h-5 text-white/70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M7 17L17 7M17 7H7M17 7v10"
              />
            </svg>
          </div>
        </div>

        <!-- Bottom: the brand itself, then one line about it -->
        <div>
          <component
            :is="headingTag"
            class="font-light text-white tracking-tight text-3xl md:text-4xl lg:text-5xl"
            :class="logoUrl ? 'mb-5' : 'mb-3'"
          >
            <img
              v-if="logoUrl"
              :src="logoUrl"
              :alt="brand.displayName"
              class="h-10 md:h-12 w-auto max-w-[75%] object-contain object-left"
            />
            <template v-else>{{ brand.displayName }}</template>
          </component>
          <p
            class="text-sm md:text-base text-white/80 font-light leading-relaxed max-w-md"
          >
            {{ brand.displayText }}
          </p>
        </div>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup>
import { urlFor } from "~/utils/sanity";
import { brandCardBackground, brandCardOverlay } from "~/utils/brands";

const props = defineProps({
  // A brand record that has been through presentBrands().
  brand: { type: Object, required: true },
  // Show the brand's own logo instead of its name in text.
  showLogo: { type: Boolean, default: false },
  // "wide" (default), "feature" (taller, for a lead card) or "half" (in a two-column row).
  size: { type: String, default: "wide" },
  headingTag: { type: String, default: "h3" },
});

const heights = {
  wide: "min-h-[400px] md:min-h-[480px]",
  feature: "min-h-[440px] md:min-h-[520px] lg:min-h-[560px]",
  half: "min-h-[400px] md:min-h-[460px]",
};
const heightClass = computed(() => heights[props.size] || heights.wide);

const logoUrl = computed(() =>
  props.showLogo && props.brand.logo?.asset
    ? urlFor(props.brand.logo).height(144).auto("format").url()
    : null,
);
</script>
