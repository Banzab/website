<template>
  <section class="section-sheet">
    <div class="bg-stone-50">
      <div class="py-24 md:py-28 lg:py-32">
        <div class="max-w-6xl mx-auto px-6 md:px-8">
          <!-- Header -->
          <div class="text-center mb-16 md:mb-20">
            <p
              class="text-xs uppercase tracking-[0.15em] text-gray-400 font-medium mb-6"
            >
              Where we are
            </p>
            <h2
              class="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight text-gray-900 mb-5 leading-tight"
            >
              From Erbil, outward.
            </h2>
            <p
              class="text-base text-gray-500 font-light leading-relaxed max-w-xl mx-auto"
            >
              Every Banzab brand started in Erbil. Smoothie Season now has 12
              cafés open or under construction, in Erbil, Sulaymaniyah and
              Zakho.
            </p>
          </div>

          <!-- Cities -->
          <div
            class="grid grid-cols-1 md:grid-cols-3 border-t border-gray-200"
          >
            <div
              v-for="city in cities"
              :key="city.name"
              class="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0 border-b md:border-b-0 md:border-r last:md:border-r-0 border-gray-200"
            >
              <p
                class="text-[11px] uppercase tracking-[0.15em] text-gray-400 font-medium mb-3"
              >
                {{ city.status }}
              </p>
              <h3
                class="text-2xl md:text-3xl font-light text-gray-900 tracking-tight mb-3"
              >
                {{ city.name }}
              </h3>
              <p
                v-if="city.detail"
                class="text-sm text-gray-500 font-light leading-relaxed"
              >
                {{ city.detail }}
              </p>
            </div>
          </div>

          <!-- Link -->
          <div class="text-center mt-12">
            <NuxtLink
              to="/brands/smoothie-season"
              class="inline-flex items-center gap-3 text-sm font-medium text-gray-900 hover:text-gray-500 transition-colors"
            >
              <span>See all locations</span>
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
const cities = [
  {
    name: "Erbil",
    status: "Home city",
    detail:
      "Seven Smoothie Season cafés: Erbil Avenue · 32 Park · Mass City · Baxtyari · Runaki · Bahrka Rd · 60m Street",
  },
  {
    name: "Sulaymaniyah",
    status: "Coming soon",
    detail: "Our first café here is under construction.",
  },
  {
    name: "Zakho",
    status: "Coming soon",
    detail: "Our first café here is under construction.",
  },
];
</script>
