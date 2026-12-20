<template>
  <!-- A product picture with a clear background, set on one flat colour.
       The pictures come with different amounts of empty space around the
       product, so once a picture has loaded this measures where the product
       actually is and centres it at the same size in every panel. -->
  <div class="cutout" :class="{ 'is-ready': ready }" :style="{ background: tint }">
    <img
      v-if="src"
      ref="picture"
      :src="src"
      :alt="alt"
      :crossorigin="plain ? undefined : 'anonymous'"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      :class="placement ? 'is-placed' : ''"
      :style="placement || undefined"
      @load="arrange"
      @error="failed"
    />
    <span v-else class="cutout-letter" aria-hidden="true">{{ (alt || "").charAt(0) }}</span>
  </div>
</template>

<script setup>
const props = defineProps({
  src: { type: String, default: "" },
  alt: { type: String, default: "" },
  // The product's own colour from the content system: { hex }.
  color: { type: Object, default: null },
  eager: { type: Boolean, default: false },
  // How much of the panel the product may fill, each way.
  room: { type: Number, default: 0.76 },
});

const picture = ref(null);
const ready = ref(false);
const placement = ref(null);
// True once the picture had to be asked for again without permission to read
// its pixels: it is then shown fitted, not measured.
const plain = ref(false);

// White or no colour would leave the panel invisible on the page.
const tint = computed(() => {
  const hex = props.color?.hex?.toLowerCase();
  return !hex || /^#f{3}(f{3})?$/.test(hex) ? "#f5f5f4" : hex;
});

function arrange() {
  const img = picture.value;
  if (!img || !img.naturalWidth) return;
  try {
    const W = img.naturalWidth;
    const H = img.naturalHeight;
    const scale = Math.min(1, 160 / Math.max(W, H));
    const w = Math.max(1, Math.round(W * scale));
    const h = Math.max(1, Math.round(H * scale));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    context.drawImage(img, 0, 0, w, h);
    const pixels = context.getImageData(0, 0, w, h).data;

    let left = w;
    let top = h;
    let right = -1;
    let bottom = -1;
    for (let y = 0; y < h; y += 1) {
      for (let x = 0; x < w; x += 1) {
        if (pixels[(y * w + x) * 4 + 3] > 24) {
          if (x < left) left = x;
          if (x > right) right = x;
          if (y < top) top = y;
          if (y > bottom) bottom = y;
        }
      }
    }

    const wide = (right - left + 1) / w;
    const tall = (bottom - top + 1) / h;
    // Nothing to measure, or a picture that fills its frame: leave it as it is.
    if (right >= 0 && (wide < 0.96 || tall < 0.96)) {
      const box = img.parentElement.getBoundingClientRect();
      const panel = box.width / box.height;
      const widthShare = Math.min(props.room / wide, props.room / ((H / W) * panel * tall));
      const heightShare = widthShare * (H / W) * panel;
      const centreX = (left + right + 1) / 2 / w;
      const centreY = (top + bottom + 1) / 2 / h;
      placement.value = {
        width: `${widthShare * 100}%`,
        height: `${heightShare * 100}%`,
        left: `${(0.5 - widthShare * centreX) * 100}%`,
        top: `${(0.5 - heightShare * centreY) * 100}%`,
      };
    }
  } catch {
    // A picture this page may not read: it stays fitted inside the panel.
  }
  ready.value = true;
}

function failed() {
  if (plain.value) ready.value = true;
  else plain.value = true;
}

// A picture that finished loading before the page came alive never fires "load".
onMounted(() => {
  if (!props.src) ready.value = true;
  else if (picture.value?.complete) arrange();
});
watch(
  () => props.src,
  () => {
    ready.value = false;
    placement.value = null;
    plain.value = false;
  },
);
</script>

<style scoped>
.cutout {
  position: relative;
  overflow: hidden;
}
.cutout img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  padding: 10%;
  object-fit: contain;
  opacity: 0;
  /* Shows on its own after a moment where scripts are off or slow. */
  animation: cutout-show 0.3s ease 1.6s forwards;
}
.cutout img.is-placed {
  inset: auto;
  padding: 0;
  max-width: none;
  object-fit: fill;
}
.cutout.is-ready img {
  opacity: 1;
  animation: none;
  transition: opacity 0.35s ease;
}
.cutout-letter {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 300;
  line-height: 1;
  color: rgba(2, 0, 0, 0.1);
  font-size: clamp(4rem, 18vw, 10rem);
}
@keyframes cutout-show {
  to {
    opacity: 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cutout img,
  .cutout.is-ready img {
    transition: none;
    animation-duration: 0s;
  }
}
</style>
