<template>
  <!-- The same section on every inner page: a rule, the heading on the left, the content on the right. -->
  <section :id="anchor || undefined" class="max-w-6xl mx-auto px-6 md:px-8 scroll-mt-24">
    <div
      class="border-t border-gray-200 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
    >
      <div class="lg:col-span-4">
        <p
          v-if="label"
          data-label
          class="text-xs uppercase tracking-[0.15em] text-gray-400 font-medium mb-4"
        >
          {{ label }}
        </p>
        <h2
          class="text-3xl md:text-4xl font-light tracking-tight text-gray-900 leading-tight"
        >
          {{ title }}
        </h2>
        <p
          v-if="text"
          class="mt-4 text-base text-gray-500 font-light leading-relaxed"
        >
          {{ text }}
        </p>
        <slot name="aside" />
      </div>
      <div class="lg:col-span-8">
        <slot />
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  label: { type: String, default: "" },
  title: { type: String, required: true },
  text: { type: String, default: "" },
  anchor: { type: String, default: "" },
});
</script>
