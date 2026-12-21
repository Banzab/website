<template>
  <!-- The same opening for every inner page: small label, large title, one short introduction. -->
  <div class="max-w-6xl mx-auto px-6 md:px-8" :class="tight ? 'mb-8 md:mb-10' : 'mb-10 md:mb-14'">
    <slot name="before" />
    <h1>
      <span
        v-if="eyebrow"
        data-label
        class="block text-xs uppercase tracking-[0.15em] text-gray-400 font-medium mb-5"
      >
        {{ eyebrow }}
      </span>
      <span
        class="block font-light text-gray-900 tracking-tight"
        :class="
          small
            ? 'text-3xl md:text-4xl lg:text-5xl leading-[1.15] text-balance'
            : 'text-4xl md:text-5xl lg:text-7xl leading-[1.05]'
        "
      >
        <slot name="title">{{ title }}</slot>
      </span>
    </h1>
    <p
      v-if="intro"
      class="mt-6 font-light leading-relaxed"
      :class="
        lead
          ? 'text-xl md:text-2xl text-gray-900 max-w-3xl'
          : ['text-base md:text-lg text-gray-500', tight ? 'max-w-2xl' : 'max-w-xl']
      "
    >
      {{ intro }}
    </p>
    <div v-if="$slots.default" class="mt-8">
      <slot />
    </div>
  </div>
</template>

<script setup>
defineProps({
  eyebrow: { type: String, default: "" },
  title: { type: String, default: "" },
  intro: { type: String, default: "" },
  tight: { type: Boolean, default: false },
  // A smaller title, for a page that opens with a logo above it.
  small: { type: Boolean, default: false },
  // The introduction set larger and darker, for a page whose title is a logo.
  lead: { type: Boolean, default: false },
});
</script>
