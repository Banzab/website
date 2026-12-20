<template>
  <!-- One quiet line of links for a brand's own pages. It sits under the page's
       opening and stays at the top of the screen while the page scrolls. -->
  <div class="sticky top-0 z-40 bg-white/95 backdrop-blur-sm">
    <div class="max-w-6xl mx-auto px-6 md:px-8">
      <nav
        :aria-label="name"
        class="flex items-center justify-between gap-6 border-b border-gray-200"
      >
        <div
          class="brand-tabs-links flex gap-6 md:gap-9 -mb-px overflow-x-auto whitespace-nowrap text-sm md:text-[15px]"
        >
          <NuxtLink
            v-for="tab in tabs"
            :key="tab.key"
            :to="tab.to"
            class="py-3.5 border-b-2 transition-colors"
            :class="
              tab.key === active
                ? 'border-[#7FC56D] text-gray-900 font-medium'
                : 'border-transparent text-gray-500 font-light hover:text-gray-900'
            "
            :aria-current="tab.key === active ? 'page' : undefined"
          >
            {{ tab.label }}
          </NuxtLink>
        </div>
        <a
          v-if="instagram"
          :href="instagram"
          target="_blank"
          rel="noopener"
          class="hidden md:inline-flex flex-shrink-0 items-center gap-2 text-sm font-light text-gray-500 hover:text-gray-900 transition-colors"
        >
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="5" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
          <span>{{ words.instagram ?? "Instagram" }}</span>
        </a>
      </nav>
    </div>
  </div>
</template>

<script setup>
import { brandPageIn } from "~/utils/brandPages";

const props = defineProps({
  brandSlug: { type: String, default: "smoothie-season" },
  // overview | menu | branches | gift
  active: { type: String, default: "overview" },
  instagram: { type: String, default: "" },
});

const { locale, lp } = useLocale();
const page = computed(() => brandPageIn(props.brandSlug, locale.value.code) || {});
const words = computed(() => page.value.tabs || {});
const name = computed(() => page.value.name || "Smoothie Season");

const tabs = computed(() => {
  const home = lp(`/brands/${props.brandSlug}`);
  return [
    { key: "overview", label: words.value.overview ?? "Overview", to: home },
    { key: "menu", label: words.value.menu ?? "Menu", to: { path: home, hash: "#menu" } },
    { key: "branches", label: words.value.branches ?? "Branches", to: { path: home, hash: "#cafes" } },
    { key: "gift", label: words.value.gift ?? "Gift cards", to: lp(`/brands/${props.brandSlug}/gift-card`) },
    { key: "franchise", label: words.value.franchise ?? "Franchise", to: lp("/franchising") },
  ];
});
</script>

<style scoped>
.brand-tabs-links {
  scrollbar-width: none;
}
.brand-tabs-links::-webkit-scrollbar {
  display: none;
}
</style>
