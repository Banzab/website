<template>
  <div>
    <!-- Hero Video Section - Fixed Background -->
    <div class="hero-wrapper">
      <section class="hero-section">
        <div
          class="video-container"
          :class="{ 'is-open': introOpen, 'is-done': introDone }"
          :style="{
            width: videoWidth + '%',
            height: videoHeight + '%',
            borderRadius: videoBorderRadius + 'px',
          }"
        >
          <!-- Load screen, inside the film's frame only: the Banzab symbol,
               drawn while the film gets ready. The frame and the contour lines are traced and
               inked, and the river runs through them. -->
          <div ref="introArt" class="intro-art" aria-hidden="true">
            <svg viewBox="0 0 1080 1080" fill="none">
              <defs>
                <clipPath id="intro-symbol-inside">
                  <rect
                    :x="INTRO_SYMBOL.clip.x"
                    :y="INTRO_SYMBOL.clip.y"
                    :width="INTRO_SYMBOL.clip.size"
                    :height="INTRO_SYMBOL.clip.size"
                    :rx="INTRO_SYMBOL.clip.radius"
                    :ry="INTRO_SYMBOL.clip.radius"
                    :transform="INTRO_SYMBOL.clip.transform"
                  />
                </clipPath>
              </defs>
              <g clip-path="url(#intro-symbol-inside)">
                <path
                  v-for="(contour, index) in INTRO_SYMBOL.contours"
                  :key="index"
                  class="intro-contour"
                  :d="contour"
                  pathLength="1"
                  :style="{ '--i': index }"
                />
                <path class="intro-river" :d="INTRO_SYMBOL.river" pathLength="1" />
                <path class="intro-river-flow" :d="INTRO_SYMBOL.river" pathLength="1" />
              </g>
              <path class="intro-frame" :d="INTRO_SYMBOL.frame" pathLength="1" />
            </svg>
          </div>

          <!-- The film opens from the summit outwards once it can play. -->
          <div class="hero-film" @animationend="onFilmShown">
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
            <div class="hero-entrance max-w-7xl mx-auto px-6 md:px-8 lg:px-12 w-full">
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
import { INTRO_SYMBOL } from "~/utils/introSymbol";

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

// The load screen. The page arrives as paper with the Banzab symbol being
// drawn. The drawing always plays to the end, about a second and a half, and
// is held for a moment; then the film opens from the centre. If the film is
// not ready by then, the symbol stays and the river keeps flowing until it is.
// All of it happens inside the film's own frame; the rest of the page, the
// header included, is there from the start.
// If the script never runs, the styles open the film by themselves.
const INTRO_DRAWING = 1300; // how long the drawing takes (the styles below set it)
const INTRO_HOLD = 250; // the finished symbol stays this long before the film opens
const INTRO_LONGEST_WAIT = 2500; // after that, never wait longer than this for the film
const introOpen = ref(false);
const introDone = ref(false);
const introArt = ref(null);
const introTimers = [];

const openFilm = () => {
  introOpen.value = true;
};

// The opening has finished: stop clipping the film.
const onFilmShown = (event) => {
  if (event.target === event.currentTarget) introDone.value = true;
};

onMounted(() => {
  const video = videoRef.value;
  if (video) {
    video.muted = true;
    video.play().catch(() => {});
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    introOpen.value = true;
    introDone.value = true;
  } else {
    const later = (ms, run) => introTimers.push(setTimeout(run, ms));
    let symbolShown = false;
    let filmReady = false;
    const openWhenBoth = () => {
      if (symbolShown && filmReady) openFilm();
    };

    // Wait for the drawing itself, not for a clock: the drawing starts when
    // the page first appears, which can be a little after it was requested.
    // The river's glint never ends, so it is left out.
    const drawings = (introArt.value?.getAnimations?.({ subtree: true }) || []).filter(
      (drawing) => drawing.effect?.getComputedTiming().iterations !== Infinity,
    );
    const drawn = drawings.length
      ? Promise.allSettled(drawings.map((drawing) => drawing.finished))
      : new Promise((resolve) => later(INTRO_DRAWING, resolve));
    drawn.then(() =>
      later(INTRO_HOLD, () => {
        symbolShown = true;
        openWhenBoth();
        // The film is slow or will not play here: open on its first frame anyway.
        later(INTRO_LONGEST_WAIT, openFilm);
      }),
    );

    const onFilmReady = () => {
      filmReady = true;
      openWhenBoth();
    };
    if (video && video.readyState >= 3) onFilmReady();
    else if (video) {
      video.addEventListener("canplay", onFilmReady, { once: true });
      video.addEventListener("playing", onFilmReady, { once: true });
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
});

onUnmounted(() => {
  introTimers.forEach(clearTimeout);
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
  background: #f4f1ec; /* the film's frame while the symbol is drawn in it */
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

/* ---- Load screen ---- */

/* The Banzab symbol: the frame and each contour line are traced, then inked;
   the river is drawn through them, and keeps flowing for as long as the film
   keeps the visitor waiting. */
.intro-art {
  position: absolute;
  inset: 0;
  pointer-events: none;
  transition:
    transform 1.3s cubic-bezier(0.76, 0, 0.24, 1),
    opacity 0.8s ease 0.3s;
}

/* A box in the middle of the film's frame; the symbol is fitted and centred
   inside it, so it sits exactly where the film will open. */
.intro-art svg {
  position: absolute;
  top: 20%;
  left: 12%;
  width: 76%;
  height: 60%;
  overflow: visible;
}

.intro-art path {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}

.intro-frame {
  stroke: #020000;
  stroke-width: 10;
  animation: intro-draw 1s cubic-bezier(0.65, 0, 0.35, 1) 0.02s forwards;
}

.intro-contour {
  fill: #020000;
  fill-opacity: 0;
  stroke: #020000;
  stroke-width: 2.4;
  animation:
    intro-draw 0.7s cubic-bezier(0.65, 0, 0.35, 1) calc(var(--i) * 14ms + 0.08s) forwards,
    intro-ink 0.4s ease calc(var(--i) * 14ms + 0.48s) forwards;
}

.intro-river {
  stroke: #508eaa;
  stroke-width: 28.45;
  animation: intro-draw 0.95s cubic-bezier(0.6, 0, 0.3, 1) 0.3s forwards;
}

/* A glint that travels down the river: the only thing that moves while waiting. */
.intro-art .intro-river-flow {
  stroke: #fff;
  stroke-opacity: 0.5;
  stroke-width: 9;
  stroke-linecap: round;
  stroke-dasharray: 0.06 0.94;
  opacity: 0;
  animation: intro-flow 2.4s linear 1.4s infinite;
}

.is-open .intro-art {
  transform: scale(1.5);
  opacity: 0;
}

/* The film, the shade over it and the words: hidden behind a closed iris
   until the film is ready. The "-late" versions run by themselves after a
   few seconds, in case the script that opens the film never runs. */
.hero-film {
  position: absolute;
  inset: 0;
  visibility: hidden; /* a closed iris alone can leave a hairline at the edges */
  clip-path: circle(0% at 50% 50%);
  animation: intro-iris-late 1.2s cubic-bezier(0.76, 0, 0.24, 1) 4.5s forwards;
}

.is-open .hero-film {
  animation: intro-iris 1.2s cubic-bezier(0.76, 0, 0.24, 1) forwards;
}

.is-done .hero-film {
  visibility: visible;
  clip-path: none;
  animation: none;
}

.hero-film video {
  transform: scale(1.14);
  animation: intro-settle-late 2s cubic-bezier(0.22, 1, 0.36, 1) 4.5s forwards;
}

.is-open .hero-film video {
  animation: intro-settle 2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.hero-entrance {
  opacity: 0;
  transform: translateY(28px);
  animation: intro-rise-late 0.9s cubic-bezier(0.22, 1, 0.36, 1) 5.05s forwards;
}

.is-open .hero-entrance {
  animation: intro-rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.55s forwards;
}

@keyframes intro-draw {
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes intro-ink {
  to {
    fill-opacity: 1;
    stroke-width: 0;
  }
}

@keyframes intro-flow {
  from {
    stroke-dashoffset: 1;
    opacity: 1;
  }
  to {
    stroke-dashoffset: 0;
    opacity: 1;
  }
}

@keyframes intro-iris {
  from {
    visibility: visible;
    clip-path: circle(0% at 50% 50%);
  }
  to {
    visibility: visible;
    clip-path: circle(75% at 50% 50%);
  }
}

@keyframes intro-iris-late {
  from {
    visibility: visible;
    clip-path: circle(0% at 50% 50%);
  }
  to {
    visibility: visible;
    clip-path: circle(75% at 50% 50%);
  }
}

@keyframes intro-settle {
  to {
    transform: scale(1);
  }
}

@keyframes intro-settle-late {
  to {
    transform: scale(1);
  }
}

@keyframes intro-rise {
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes intro-rise-late {
  to {
    opacity: 1;
    transform: none;
  }
}

/* Visitors who ask for less motion get the film at once, with no load screen. */
@media (prefers-reduced-motion: reduce) {
  .intro-art {
    display: none;
  }

  .hero-film,
  .hero-film video,
  .hero-entrance {
    visibility: visible;
    clip-path: none;
    transform: none;
    opacity: 1;
    animation: none;
  }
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
