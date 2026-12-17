<template>
  <!-- The same quiet last line on every inner page. -->
  <div class="max-w-6xl mx-auto px-6 md:px-8 mb-16 md:mb-24">
    <div
      class="border-t border-gray-200 pt-8 md:pt-10 flex flex-col md:flex-row md:items-center md:justify-between gap-5"
    >
      <p class="text-base md:text-lg text-gray-500 font-light max-w-xl">
        {{ text }}
      </p>
      <div class="flex flex-wrap items-center gap-x-8 gap-y-3 flex-shrink-0">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="$lp(link.to)"
          class="inline-flex items-center gap-3 text-sm font-medium text-gray-900 hover:text-gray-500 transition-colors"
        >
          <span>{{ link.label }}</span>
          <svg
            class="w-4 h-4 rtl:rotate-180"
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
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  text: { type: String, required: true },
  links: {
    type: Array,
    default: () => [{ label: "Get in touch", to: "/contact" }],
  },
});
</script>
