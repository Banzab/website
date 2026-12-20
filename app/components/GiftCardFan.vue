<template>
  <!-- The three Smoothie Season gift cards, overlapping so that each card's
       logo and value stays in view. Side by side on wide screens, a tighter
       stack on phones. -->
  <div class="fan" dir="ltr">
    <img
      v-for="(card, index) in cards"
      :key="card.file"
      :src="`/brands/smoothie-season/gift-card/${card.file}`"
      :alt="`${label} ${card.value} IQD`"
      width="1000"
      height="631"
      loading="lazy"
      :class="`card c${index}`"
    />
  </div>
</template>

<script setup>
defineProps({
  // The words read out before each card's value, such as "Smoothie Season gift card".
  label: { type: String, default: "Smoothie Season gift card," },
});

// Back to front.
const cards = [
  { file: "card-100k.jpg", value: "100,000" },
  { file: "card-50k.jpg", value: "50,000" },
  { file: "card-30k.jpg", value: "30,000" },
];
</script>

<style scoped>
.fan {
  position: relative;
  width: 100%;
  max-width: 320px;
  aspect-ratio: 56 / 42;
  margin: 0 auto;
}
.card {
  position: absolute;
  width: 58%;
  height: auto;
  border-radius: 4.2% / 6.6%;
  box-shadow: 0 22px 44px rgba(4, 20, 15, 0.45);
}
.c0 { left: 41%; top: 2%; transform: rotate(5deg); }
.c1 { left: 21%; top: 21%; transform: rotate(-1deg); }
.c2 { left: 1%; top: 41%; transform: rotate(-6deg); }

@media (min-width: 768px) {
  .fan {
    max-width: 640px;
    aspect-ratio: 56 / 30;
  }
  .card { width: 46%; }
  .c0 { left: 53%; top: 2%; }
  .c1 { left: 27%; top: 15%; }
  .c2 { left: 1%; top: 30%; }
}
</style>
