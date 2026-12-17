<template>
  <!-- One brand: its photo, shown whole, and below it the brand's logo and one line about it. -->
  <NuxtLink
    :to="$lp(`/brands/${brand.slug.current}`)"
    class="group flex flex-col h-full rounded-3xl overflow-hidden bg-gray-950"
  >
    <div class="overflow-hidden bg-gray-900">
      <img
        v-if="localPhoto"
        v-bind="localPhoto"
        sizes="(min-width: 1152px) 352px, (min-width: 768px) 31vw, 100vw"
        width="1280"
        height="1600"
        loading="lazy"
        :alt="brand.displayName"
        class="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />
      <img
        v-else-if="brand.cardImage"
        :src="urlFor(brand.cardImage).width(1280).height(1600).fit('crop').auto('format').url()"
        width="1280"
        height="1600"
        loading="lazy"
        :alt="brand.displayName"
        class="w-full aspect-[4/5] object-cover"
      />
      <div v-else class="w-full aspect-[4/5]" :style="{ background: brand.cardColor?.hex || '#111827' }"></div>
    </div>

    <div class="flex flex-col flex-1 p-7 md:p-6 lg:p-8">
      <div class="flex items-center justify-between gap-4 mb-6">
        <span class="text-[11px] uppercase tracking-[0.15em] text-white/60 font-medium">
          {{ brand.displayLabel }}
        </span>
        <span
          class="w-10 h-10 flex-shrink-0 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 transition-colors"
        >
          <svg
            class="w-4 h-4 text-white/70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 17L17 7M17 7H7M17 7v10" />
          </svg>
        </span>
      </div>

      <component :is="headingTag" class="font-light text-white tracking-tight text-2xl lg:text-3xl mb-4">
        <img
          v-if="logoUrl"
          :src="logoUrl"
          :alt="brand.displayName"
          class="h-9 lg:h-10 w-auto max-w-[85%] object-contain object-left rtl:object-right"
        />
        <template v-else>{{ brand.displayName }}</template>
      </component>

      <p class="text-sm text-white/75 font-light leading-relaxed">
        {{ brand.displayText }}
      </p>
    </div>
  </NuxtLink>
</template>

<script setup>
import { urlFor } from "~/utils/sanity";
import { brandPhoto } from "~/utils/brandPages";

const props = defineProps({
  // A brand record that has been through presentBrands().
  brand: { type: Object, required: true },
  // Show the brand's own logo instead of its name in text.
  showLogo: { type: Boolean, default: false },
  headingTag: { type: String, default: "h3" },
});

// The card photo kept with the site, if this brand has one.
const localPhoto = computed(() =>
  props.brand.displayPhoto ? brandPhoto(props.brand.slug.current, props.brand.displayPhoto) : null,
);

// The brand's full logo for dark backgrounds: the file kept with the site if
// there is one, otherwise the logo stored in the content system.
const logoUrl = computed(() => {
  if (!props.showLogo) return null;
  if (props.brand.displayLogo) return props.brand.displayLogo;
  return props.brand.logo?.asset ? urlFor(props.brand.logo).height(144).auto("format").url() : null;
});
</script>
