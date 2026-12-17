<template>
  <section v-if="displayPartners.length" class="section-sheet">
    <div class="bg-white">
      <div class="py-14 md:py-16">
        <div class="max-w-4xl mx-auto px-6 md:px-8 text-center">
          <h2
            class="text-xs uppercase tracking-[0.15em] text-gray-400 font-medium mb-6"
          >
            {{ label }}
          </h2>
          <ul
            class="flex flex-wrap justify-center gap-x-3 gap-y-2 text-sm md:text-base font-light text-gray-500"
          >
            <li
              v-for="(partner, index) in displayPartners"
              :key="partner"
              class="flex items-center gap-x-3"
            >
              <span>{{ partner }}</span>
              <span
                v-if="index < displayPartners.length - 1"
                class="text-gray-300"
                aria-hidden="true"
                >·</span
              >
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  data: { type: Object, default: null },
});

const fallbackPartners = [];

// One small label above the names; the heading from the content system, without its full stop.
const label = computed(() =>
  (props.data?.partnersHeading || "Institutions and companies we have served").replace(/\.$/, ""),
);

const displayPartners = computed(() => {
  return props.data?.partnersList?.length
    ? props.data.partnersList
    : fallbackPartners;
});
</script>
