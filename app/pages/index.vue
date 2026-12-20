<template>
  <div>
    <!-- Hero Video Section - Fixed Background -->
    <div class="hero-wrapper">
      <section class="hero-section">
        <div
          class="video-container"
          :style="{
            width: videoWidth + '%',
            height: videoHeight + '%',
            borderRadius: videoBorderRadius + 'px',
          }"
        >
          <video
            ref="videoRef"
            autoplay
            muted
            loop
            playsinline
            preload="auto"
            aria-hidden="true"
            poster="/photos/home/hero-poster.jpg"
            class="w-full h-full object-cover"
            src="https://ve5dvwwadbjuag7n.public.blob.vercel-storage.com/banzab-hero.mp4"
          ></video>

          <!-- Dark overlay -->
          <div class="absolute inset-0 bg-black/50"></div>

          <!-- Hero Content -->
          <div
            class="hero-content-wrapper"
            :style="{
              transform: `translateY(${heroTextOffset}px)`,
              opacity: heroTextOpacity,
            }"
          >
            <div class="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 w-full">
              <div
                class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 lg:gap-12"
              >
                <!-- Left: what Banzab is, in one screen -->
                <div class="max-w-2xl">
                  <h1 class="text-white">
                    <span
                      class="block text-4xl md:text-5xl xl:text-6xl font-light tracking-tight leading-[1.05]"
                    >
                      {{ home?.heroHeading || "Built on higher ground." }}
                    </span>
                  </h1>
                  <p
                    class="mt-5 md:mt-6 text-sm md:text-lg text-white/80 font-light leading-relaxed max-w-xl"
                  >
                    <template v-if="L.heroText">{{ L.heroText }}</template>
                  <template v-else>We build food and beverage brands in Erbil, and run them
                  ourselves.</template>
                  </p>
                  <div class="mt-6 md:mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <NuxtLink
                      :to="$lp('/brands')"
                      class="inline-block bg-white text-gray-900 px-6 py-3 text-sm font-medium hover:bg-gray-100 transition-colors rounded-full"
                    >
                      {{ L.meetBrands ?? "Meet the brands" }}
                    </NuxtLink>
                    <NuxtLink
                      :to="$lp('/franchising')"
                      class="text-sm font-medium text-white hover:text-white/70 transition-colors"
                    >
                      {{ L.franchising ?? "Franchising →" }}
                    </NuxtLink>
                  </div>
                </div>

                <!-- Right: Brand logos -->
                <div
                  v-if="homepage?.brandShowcaseLogos?.length"
                  class="flex flex-wrap items-center gap-x-5 gap-y-3 sm:gap-6 md:gap-8 flex-shrink-0 lg:pb-2"
                >
                  <NuxtLink
                    v-for="item in homepage.brandShowcaseLogos"
                    :key="item._key"
                    :to="$lp((item.link?.startsWith('/') ? item.link : `/${item.link}`) || '/brands')"
                    class="group block"
                  >
                    <img
                      :src="
                        urlFor(item.logo).height(44).auto('format').url()
                      "
                      :alt="item.name"
                      class="h-5 sm:h-8 md:h-11 w-auto opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- Sections, on one continuous sheet of paper -->
    <div class="home-paper bg-paper">
    <HomeQuoteStats :data="home" />
    <HomeBrands :data="home" />
    <HomeFootprint />
    <HomeWhyBanzab :data="home" />
    <HomeFranchising />
    <HomeStory />
    <HomeNews />
    <HomePartners :data="home" />
    <HomeCTA :data="home" />
    </div>

    <!-- Footer -->
    <div class="homepage-footer">
      <AppFooter />
    </div>
  </div>
</template>

<script setup>
import { useSanityQuery } from "~/composables/useSanity";
import { urlFor } from "~/utils/sanity";

definePageMeta({
  layout: "default",
});

const { data: homepage } = await useSanityQuery(
  "homepage",
  `*[_type == "homepage"][0] {
    heroHeading,
    brandShowcaseText,
    brandShowcaseLogos[] {
      _key,
      name,
      logo,
      link
    },
    quoteEyebrow,
    quoteText,
    quoteAttribution,
    stats,
    marqueeItems,
    whyBanzabEyebrow,
    whyBanzabHeading,
    whyBanzabSubtitle,
    pillars,
    brandsEyebrow,
    brandsHeading,
    brandsSubtitle,
    partnersEyebrow,
    partnersHeading,
    partnersList,
    ctaHeading,
    ctaDescription,
    ctaButtonText
  }`,
);

// In Kurdish and Arabic the translated words are laid over the English record
// from the content system, so every section below reads one object.
const { locale, text, localizedHead } = useLocale();
const L = text("home");
const home = computed(() => {
  if (!L.value.heroHeading) return homepage.value;
  return {
    ...homepage.value,
    ...L.value,
    stats: L.value.stats.map((stat, index) => ({ ...stat, _key: `stat-${index}` })),
    pillars: L.value.pillars.map((pillar, index) => ({ ...pillar, _key: `pillar-${index}` })),
  };
});

const videoRef = ref(null);
const videoWidth = ref(92);
const videoHeight = ref(80);
const videoBorderRadius = ref(16);
const heroTextOffset = ref(0);
const heroTextOpacity = ref(1);

onMounted(() => {
  if (videoRef.value) {
    videoRef.value.muted = true;
    videoRef.value.play().catch(() => {});
  }

  if (process.client) {
    window.addEventListener("scroll", handleScroll, { passive: true });
  }
});

onUnmounted(() => {
  if (process.client) {
    window.removeEventListener("scroll", handleScroll);
  }
});

const handleScroll = () => {
  const scrollPosition = window.scrollY;
  const windowHeight = window.innerHeight;

  const expandEnd = windowHeight * 0.4;

  if (scrollPosition >= expandEnd) {
    videoWidth.value = 100;
    videoHeight.value = 100;
    videoBorderRadius.value = 0;
  } else {
    const progress = scrollPosition / expandEnd;
    videoWidth.value = 90 + progress * 10;
    videoHeight.value = 80 + progress * 20;
    videoBorderRadius.value = 16 - progress * 16;
  }

  const textFadeEnd = windowHeight * 0.5;

  if (scrollPosition > textFadeEnd) {
    heroTextOffset.value = 300;
    heroTextOpacity.value = 0;
  } else {
    const progress = scrollPosition / textFadeEnd;
    heroTextOffset.value = scrollPosition * 1.5;
    heroTextOpacity.value = Math.max(0, 1 - progress * 1.5);
  }
};

const pageTitle = "Banzab Co. | Food & Beverage Brands from Erbil";
const pageDescription =
  "Banzab is the Erbil company behind Smoothie Season, Gravaa and Pyarra. We build food and beverage brands and stay involved in how their products are made, supplied and sold.";

// The video's first frame is a picture kept with the site. It is fetched
// first, so the top of the page is filled the moment it opens, and the
// connection to the video's host is opened early so the video follows sooner.
useHead({
  link: [
    { rel: "preload", as: "image", href: "/photos/home/hero-poster.jpg", fetchpriority: "high" },
    { rel: "preconnect", href: "https://ve5dvwwadbjuag7n.public.blob.vercel-storage.com" },
  ],
});

useHead(() => ({
  ...localizedHead({
    title: L.value.seoTitle ?? pageTitle,
    description: L.value.seoDescription ?? pageDescription,
    path: "/",
  }),
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": "https://www.banzab.com/#organization",
        name: "Banzab Co.",
        legalName: "Banzab Company",
        description: pageDescription,
        url: "https://www.banzab.com/",
        email: "contact@banzab.com",
        telephone: "+9647504005558",
        foundingDate: "2018",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Spanish Village No. 272",
          addressLocality: "Erbil",
          addressRegion: "Kurdistan Region",
          addressCountry: "IQ",
        },
        brand: [
          { "@type": "Brand", name: "Smoothie Season", url: "https://www.banzab.com/brands/smoothie-season" },
          { "@type": "Brand", name: "Gravaa", url: "https://www.banzab.com/brands/gravaa" },
          { "@type": "Brand", name: "Pyarra", url: "https://www.banzab.com/brands/pyarra" },
        ],
      }),
    },
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Banzab Co.",
        url: "https://www.banzab.com/",
        inLanguage: locale.value.hreflang,
        publisher: { "@id": "https://www.banzab.com/#organization" },
      }),
    },
  ],
}));
</script>

<style scoped>
.hero-wrapper {
  height: 100vh;
  position: relative;
}

.hero-section {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  z-index: 1;
}

.video-container {
  background: #14110f;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  overflow: hidden;
  max-width: 1280px;
  transition:
    width 0.3s ease-out,
    height 0.3s ease-out,
    border-radius 0.3s ease-out;
}

.hero-content-wrapper {
  position: absolute;
  bottom: 12%;
  left: 0;
  right: 0;
  pointer-events: auto;
}

video {
  object-position: center center;
}

.homepage-footer {
  position: relative;
  z-index: 5;
}

@media (max-width: 768px) {
  .hero-content-wrapper {
    bottom: 10%;
  }
}
</style>
