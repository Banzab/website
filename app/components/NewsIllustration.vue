<template>
  <!-- The drawing shown on a news card that has no photo: a contour map made
       for that post (see utils/newsArt.js). It is decoration, so it is hidden
       from screen readers. On right-to-left pages it is mirrored, so the hill
       stays clear of the words. -->
  <svg
    class="absolute inset-0 h-full w-full rtl:-scale-x-100"
    viewBox="0 0 800 450"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <path :id="art.id" :d="art.shape" fill="none" vector-effect="non-scaling-stroke" />
    </defs>
    <rect width="800" height="450" :fill="colors.background" />
    <g
      class="origin-center transition-transform duration-700 group-hover:scale-[1.04]"
      :stroke="colors.line"
    >
      <use
        v-for="ring in art.rings"
        :key="ring.index"
        :href="`#${art.id}`"
        :transform="ring.transform"
        :stroke-opacity="ring.strong ? colors.strong : colors.soft"
        :stroke-width="ring.strong ? 1.4 : 1"
      />
      <path
        :d="art.river"
        fill="none"
        :stroke="colors.accent"
        stroke-width="2.25"
        stroke-linecap="round"
        vector-effect="non-scaling-stroke"
      />
      <circle :cx="art.summit.x" :cy="art.summit.y" r="4.5" :fill="colors.accent" stroke="none" />
    </g>
  </svg>
</template>

<script setup>
import { newsArt, newsArtThemes } from "~/utils/newsArt";

const props = defineProps({
  // What the drawing is worked out from; a post's address, so each post has its own.
  seed: { type: String, default: "" },
  // "dark", "slate", "stone" or "light".
  theme: { type: String, default: "dark" },
});

const art = computed(() => newsArt(props.seed));
const colors = computed(() => newsArtThemes[props.theme] || newsArtThemes.dark);
</script>
