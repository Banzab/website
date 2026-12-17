<template>
  <NuxtLink :to="`/brands/${brand.slug.current}`" class="group block">
    <div
      class="relative rounded-3xl overflow-hidden"
      :class="heightClass"
      :style="brandCardBackground(brand)"
    >
      <!-- Photo -->
      <img
        v-if="brand.cardImage"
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
        :style="brandCardOverlay(brand, detailed ? 0.75 : 0.55)"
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
            <template v-if="number">{{ number }} · </template
            >{{ brand.displayLabel }}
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

        <!-- Bottom: name, description, facts -->
        <div>
          <component
            :is="headingTag"
            class="font-light text-white tracking-tight"
            :class="
              detailed
                ? 'text-4xl md:text-5xl lg:text-6xl mb-4'
                : 'text-3xl md:text-4xl lg:text-5xl mb-3'
            "
          >
            {{ brand.displayName }}
          </component>
          <p
            class="text-sm md:text-base text-white/80 font-light leading-relaxed max-w-xl"
          >
            {{ detailed ? brand.displayDetail : brand.displayText }}
          </p>

          <dl
            v-if="detailed && brand.displayFacts.length"
            class="mt-8 pt-6 border-t border-white/20 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 max-w-2xl"
          >
            <div v-for="fact in brand.displayFacts" :key="fact.label">
              <dt
                class="text-[11px] uppercase tracking-[0.15em] text-white/50 font-medium"
              >
                {{ fact.label }}
              </dt>
              <dd class="text-sm text-white/90 font-light mt-1">
                {{ fact.value }}
              </dd>
            </div>
          </dl>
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
  // Adds the longer description and the facts row (Brands page).
  detailed: { type: Boolean, default: false },
  // Optional "01", "02" in front of the label.
  number: { type: String, default: "" },
  headingTag: { type: String, default: "h3" },
});

const heightClass = computed(() =>
  props.detailed
    ? "min-h-[520px] md:min-h-[560px] lg:min-h-[620px]"
    : "min-h-[400px] md:min-h-[480px]",
);
</script>
