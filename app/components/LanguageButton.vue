<template>
  <!-- The language button in the header: shows the current language, and opens
       a small list of the three languages. Choosing one opens the same page in
       that language; every link on the site then stays in it. -->
  <div ref="root" class="relative" @keydown.esc="open = false">
    <button
      type="button"
      class="inline-flex items-center gap-2 h-10 rounded-full border border-gray-200 bg-white/80 text-sm font-medium text-gray-700 hover:border-gray-900 hover:text-gray-900 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
      :class="compact ? 'w-10 justify-center' : 'px-3.5'"
      aria-haspopup="true"
      :aria-expanded="open"
      :aria-label="`${label}: ${locale.label}`"
      @click="open = !open"
    >
      <svg class="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke-width="1.5" />
        <path stroke-width="1.5" stroke-linecap="round" d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9s1.3-6.4 3.8-9z" />
      </svg>
      <template v-if="!compact">
        <span :lang="locale.hreflang">{{ locale.label }}</span>
        <svg
          class="w-3.5 h-3.5 text-gray-400 transition-transform"
          :class="{ 'rotate-180': open }"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 9l6 6 6-6" />
        </svg>
      </template>
    </button>

    <Transition name="language-list">
      <ul
        v-if="open"
        class="script-arabic absolute end-0 top-full mt-2 w-48 rounded-2xl border border-gray-200 bg-white p-1.5 shadow-xl shadow-gray-300/40 z-[60]"
      >
        <li v-for="item in switchLinks" :key="item.code">
          <NuxtLink
            :to="item.to"
            :lang="item.hreflang"
            :hreflang="item.hreflang"
            :aria-current="item.current ? 'true' : undefined"
            class="flex items-center justify-between gap-4 rounded-xl px-3.5 py-2.5 text-sm transition-colors"
            :class="
              item.current
                ? 'bg-stone-100 font-medium text-gray-900'
                : 'font-light text-gray-600 hover:bg-stone-50 hover:text-gray-900'
            "
            @click="open = false"
          >
            <span>{{ item.label }}</span>
            <svg
              v-if="item.current"
              class="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </NuxtLink>
        </li>
      </ul>
    </Transition>
  </div>
</template>

<script setup>
defineProps({
  // Round icon-only button, for the phone header.
  compact: { type: Boolean, default: false },
});

const { locale, text, switchLinks } = useLocale();
const chrome = text("chrome");
const label = computed(() => chrome.value.language ?? "Language");

const open = ref(false);
const root = ref(null);
const route = useRoute();

// A press anywhere else on the page closes the list.
function onPress(event) {
  if (root.value && !root.value.contains(event.target)) open.value = false;
}
watch(open, (isOpen) => {
  if (!import.meta.client) return;
  if (isOpen) document.addEventListener("pointerdown", onPress);
  else document.removeEventListener("pointerdown", onPress);
});
onBeforeUnmount(() => {
  if (import.meta.client) document.removeEventListener("pointerdown", onPress);
});
watch(() => route.fullPath, () => {
  open.value = false;
});
</script>

<style>
.language-list-enter-active,
.language-list-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.language-list-enter-from,
.language-list-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
