<template>
  <section class="section-sheet">
    <div class="bg-white">
      <div class="py-24 md:py-32 lg:py-40">
        <div class="max-w-6xl mx-auto px-6 md:px-8">
          <!-- Header -->
          <div class="text-center mb-16 md:mb-24">
            <p
              class="text-xs uppercase tracking-[0.15em] text-gray-400 font-medium mb-6"
            >
              {{ data?.brandsEyebrow || "Brands" }}
            </p>
            <h2
              class="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight text-gray-900 mb-5 leading-tight"
            >
              {{ data?.brandsHeading || "Three brands. One standard." }}
            </h2>
            <p
              class="text-base text-gray-500 font-light leading-relaxed max-w-xl mx-auto"
            >
              {{
                data?.brandsSubtitle ||
                "The café where you get your smoothie, the beans in its espresso machine and the snacks on its shelf all come from one company."
              }}
            </p>
          </div>

          <!-- Company Cards -->
          <div v-if="brandCards.length" class="space-y-8">
            <NuxtLink
              v-for="company in brandCards"
              :key="company._id"
              :to="`/brands/${company.slug.current}`"
              class="group block"
            >
              <div
                class="relative rounded-3xl overflow-hidden min-h-[400px] md:min-h-[480px]"
                :style="cardBackground(company)"
              >
                <!-- Card Image -->
                <img
                  v-if="company.cardImage"
                  :src="
                    urlFor(company.cardImage).width(1200).auto('format').url()
                  "
                  :alt="company.name"
                  class="absolute inset-0 w-full h-full object-cover"
                />

                <!-- Ambient glow fallback (no image) -->
                <div
                  v-if="!company.cardImage"
                  class="absolute inset-0 opacity-20"
                >
                  <div
                    class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-white/5 blur-3xl"
                  ></div>
                </div>

                <!-- Overlay -->
                <div
                  class="absolute inset-0"
                  :style="cardOverlay(company)"
                ></div>

                <!-- Content -->
                <div
                  class="relative h-full min-h-[400px] md:min-h-[480px] flex flex-col justify-between p-8 md:p-10 lg:p-14"
                >
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-3">
                      <span
                        class="text-[11px] uppercase tracking-[0.15em] text-white/70 font-medium"
                        >{{ company.homeLabel }}</span
                      >
                    </div>
                    <div
                      class="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 transition-colors"
                    >
                      <svg
                        class="w-5 h-5 text-white/70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="1.5"
                          d="M7 17L17 7M17 7H7M17 7v10"
                        />
                      </svg>
                    </div>
                  </div>

                  <div>
                    <h3
                      class="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight mb-3"
                    >
                      {{ company.homeName }}
                    </h3>
                    <p
                      class="text-sm md:text-base text-white/70 font-light leading-relaxed max-w-lg"
                    >
                      {{ company.homeText }}
                    </p>
                  </div>
                </div>
              </div>
            </NuxtLink>
          </div>

          <!-- View All -->
          <div class="text-center mt-12">
            <NuxtLink
              to="/brands"
              class="inline-flex items-center gap-3 text-sm font-medium text-gray-900 hover:text-gray-500 transition-colors"
            >
              <span>View all brands</span>
              <svg
                class="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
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
    </div>
  </section>
</template>

<script setup>
import { useSanityQuery } from "~/composables/useSanity";
import { urlFor } from "~/utils/sanity";

defineProps({
  data: { type: Object, default: null },
});

// Home page wording for each brand card, in the order the brands are presented.
// A brand without an entry here falls back to its own name, category and tagline.
const homeCopy = {
  "smoothie-season": {
    order: 1,
    name: "Smoothie Season",
    label: "Smoothies, coffee & shakes",
    text: "A café brand founded on smoothies, with coffee, matcha and protein shakes beside them. Twelve cafés open or under construction.",
  },
  gravaa: {
    order: 2,
    name: "Gravaa",
    label: "Coffee & matcha",
    text: "Our coffee and matcha brand. Signature Crema is roasted in Italy and served in every Smoothie Season café.",
  },
  pyarra: {
    order: 3,
    name: "Pyarra",
    label: "Packaged snacks",
    text: "Snacks for the café, the gym and the way to work: ten bars, two granolas and four 60 ml shots.",
  },
};

const { data: companies } = await useSanityQuery(
  "home-brands",
  `*[_type == "brand"] | order(sortOrder asc) {
    _id,
    name,
    slug,
    tagline,
    category,
    founded,
    cardImage,
    cardColor,
    cardOverlayIntensity
  }`,
);

const brandCards = computed(() =>
  (companies.value || [])
    .map((company, index) => {
      const copy = homeCopy[company.slug?.current] || {};
      return {
        ...company,
        homeOrder: copy.order ?? 10 + index,
        homeName: copy.name || company.name,
        homeLabel: copy.label || company.category,
        homeText: copy.text || company.tagline,
      };
    })
    .sort((a, b) => a.homeOrder - b.homeOrder),
);

function cardBackground(company) {
  if (company.cardImage) return {};
  return { background: cardGradient(company.cardColor) };
}

function cardOverlay(company) {
  const intensity = company.cardOverlayIntensity ?? 40;
  const opacity = intensity / 100;
  const hex = company.cardColor?.hex;

  if (company.cardImage && hex) {
    return {
      background: `linear-gradient(to top, ${hexToRgba(hex, opacity)} 0%, ${hexToRgba(hex, opacity * 0.4)} 50%, transparent 100%)`,
    };
  }

  return {
    background: `linear-gradient(to top, rgba(0,0,0,${opacity}) 0%, rgba(0,0,0,${opacity * 0.3}) 50%, transparent 100%)`,
  };
}

function cardGradient(color) {
  const hex = color?.hex || "#1a1a2e";
  return `linear-gradient(135deg, ${hex} 0%, ${adjustBrightness(hex, -30)} 50%, #111827 100%)`;
}

function hexToRgba(hex, alpha) {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r},${g},${b},${alpha})`;
}

function adjustBrightness(hex, amount) {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, Math.min(255, (num >> 16) + amount));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00ff) + amount));
  const b = Math.max(0, Math.min(255, (num & 0x0000ff) + amount));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}
</script>
