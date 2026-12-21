<template>
  <div v-if="company" class="pt-14 md:pt-16" :class="page.tabs ? 'brand-accent' : ''">
    <!-- Back link -->
    <div class="max-w-6xl mx-auto px-6 md:px-8 mb-6">
      <NuxtLink
        :to="$lp('/brands')"
        class="inline-flex items-center gap-2 text-sm text-gray-400 font-light hover:text-gray-900 transition-colors"
      >
        <svg class="w-4 h-4 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 17l-4-4m0 0l4-4m-4 4h18" />
        </svg>
        <span>{{ chrome.nav?.brands ?? "Brands" }}</span>
      </NuxtLink>
    </div>

    <!-- The same opening as every inner page -->
    <PageHeader
      :eyebrow="page.logo ? '' : page.eyebrow || company.category"
      :title="displayName"
      :intro="page.lead || company.description"
      :tight="Boolean(page.tabs)"
      :lead="Boolean(page.logo && !page.title)"
      :small="Boolean(page.logo && page.title)"
    >
      <!-- A brand with its own line of links opens with its logo and a line of its own -->
      <template v-if="page.logo && page.title" #before>
        <img :src="page.logo" alt="" width="640" height="165" class="block w-[250px] h-auto mb-8 md:mb-9" />
      </template>
      <template v-if="page.title" #title>
        <span class="sr-only">{{ displayName }}: </span>{{ page.title }}
        <span v-if="page.titleNote" class="block text-gray-400">{{ page.titleNote }}</span>
      </template>
      <!-- With no line of its own, the logo is the title -->
      <template v-else-if="page.logo" #title>
        <img :src="page.logo" :alt="displayName" width="640" height="165" class="block w-[250px] md:w-[320px] h-auto" />
      </template>
      <template v-if="company.instagramUrl && !page.tabs" #default>
        <a
          :href="company.instagramUrl"
          target="_blank"
          rel="noopener"
          class="inline-flex items-center gap-2 border border-gray-200 px-4 py-2 rounded-full text-sm font-light text-gray-500 hover:text-gray-900 hover:border-gray-400 transition-colors"
        >
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="5" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
          <span>{{ labels.instagram ?? "Follow on Instagram" }}</span>
        </a>
      </template>
    </PageHeader>

    <BrandTabs
      v-if="page.tabs"
      :brand-slug="brandSlug"
      active="overview"
      :instagram="company.instagramUrl || ''"
      class="mb-8 md:mb-10"
    />

    <!-- Wide photo -->
    <div v-if="page.hero" class="max-w-6xl mx-auto px-6 md:px-8">
      <picture>
        <source type="image/webp" :srcset="photoWebp(page.hero.photo, 'wide')" sizes="(min-width: 1152px) 1088px, 100vw" />
        <img
        v-bind="photo(page.hero.photo, 'wide')"
        sizes="(min-width: 1152px) 1088px, 100vw"
        width="2000"
        height="1333"
        fetchpriority="high"
        :alt="page.hero.alt"
        class="w-full aspect-[3/2] object-cover rounded-2xl md:rounded-3xl bg-gray-100"
        />
      </picture>
    </div>

    <!-- Facts -->
    <div v-if="facts.length" class="max-w-6xl mx-auto px-6 md:px-8 mt-8 md:mt-10 mb-4 md:mb-6">
      <dl class="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-6">
        <div v-for="fact in facts" :key="fact.label">
          <dt class="text-[11px] uppercase tracking-[0.12em] text-gray-400 font-medium mb-1.5">{{ fact.label }}</dt>
          <dd class="text-sm text-gray-900 font-light leading-relaxed">{{ fact.value }}</dd>
        </div>
      </dl>
    </div>

    <!-- About -->
    <PageSection v-if="about.heading" :label="labels.about ?? 'About'" :title="about.heading">
      <p
        v-for="(paragraph, index) in about.paragraphs"
        :key="index"
        class="text-base md:text-lg text-gray-500 font-light leading-relaxed mb-6 last:mb-0 max-w-2xl"
      >
        {{ paragraph }}
      </p>
    </PageSection>

    <!-- The range, with a photo each -->
    <PageSection v-if="page.ranges" :label="page.ranges.label" :title="page.ranges.heading">
      <div
        class="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6"
        :class="page.ranges.items.length > 2 ? 'lg:grid-cols-3' : ''"
      >
        <component
          :is="range.linked ? NuxtLink : 'div'"
          v-for="range in rangeItems"
          :key="range.photo"
          :to="range.linked ? $lp(`/brands/${brandSlug}/${range.category}`) : undefined"
          class="group block"
        >
          <div class="overflow-hidden rounded-2xl bg-gray-100">
            <picture>
              <source type="image/webp" :srcset="photoWebp(range.photo)" sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 100vw" />
              <img
              v-bind="photo(range.photo)"
              sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 100vw"
              width="1280"
              height="1600"
              loading="lazy"
              :alt="range.alt"
              class="w-full aspect-[4/5] object-cover transition-transform duration-700"
              :class="range.linked ? 'group-hover:scale-[1.03]' : ''"
              />
            </picture>
          </div>
          <div class="mt-4 flex items-start justify-between gap-4">
            <div>
              <h3 class="text-xl font-light text-gray-900 tracking-tight mb-1.5">{{ range.name }}</h3>
              <p class="text-sm text-gray-500 font-light leading-relaxed">{{ range.text }}</p>
            </div>
            <span
              v-if="range.linked"
              class="mt-1 flex-shrink-0 text-gray-400 group-hover:text-gray-900 transition-colors rtl:rotate-180"
              aria-hidden="true"
            >→</span>
          </div>
        </component>
      </div>
    </PageSection>

    <!-- Short silent clips. They start when they come into view. -->
    <PageSection
      v-if="page.clips"
      :label="page.clips.label"
      :title="page.clips.heading"
      :text="page.clips.text"
    >
      <div class="grid grid-cols-3 gap-2 md:gap-4">
        <div
          v-for="clip in page.clips.items"
          :key="clip.file"
          class="overflow-hidden rounded-xl md:rounded-2xl bg-gray-900"
        >
          <video
            data-brand-clip
            muted
            loop
            playsinline
            preload="none"
            :poster="`/video/${brandSlug}/${clip.file}.jpg`"
            :aria-label="clip.label"
            width="720"
            height="1280"
            class="block w-full aspect-[9/16] object-cover"
          >
            <source :src="`/video/${brandSlug}/${clip.file}.mp4`" type="video/mp4" />
          </video>
        </div>
      </div>
    </PageSection>

    <!-- Photos -->
    <div v-if="page.gallery" class="max-w-6xl mx-auto px-6 md:px-8">
      <div class="border-t border-gray-200 py-14 md:py-20 grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4">
        <picture v-for="item in page.gallery" :key="item.photo">
          <source type="image/webp" :srcset="photoWebp(item.photo)" sizes="(min-width: 1152px) 352px, (min-width: 768px) 32vw, 48vw" />
          <img
          v-bind="photo(item.photo)"
          sizes="(min-width: 1152px) 352px, (min-width: 768px) 32vw, 48vw"
          width="1280"
          height="1600"
          loading="lazy"
          :alt="item.alt"
          class="w-full aspect-[4/5] object-cover rounded-xl md:rounded-2xl bg-gray-100"
          />
        </picture>
      </div>
    </div>

    <!-- One wide photo beside one plain statement -->
    <div v-if="page.statement" class="max-w-6xl mx-auto px-6 md:px-8">
      <div class="border-t border-gray-200 py-14 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 items-center">
        <picture>
          <source type="image/webp" :srcset="photoWebp(page.statement.photo, 'wide')" sizes="(min-width: 1152px) 516px, (min-width: 768px) 46vw, 100vw" />
          <img
          v-bind="photo(page.statement.photo, 'wide')"
          sizes="(min-width: 1152px) 516px, (min-width: 768px) 46vw, 100vw"
          width="2000"
          height="1333"
          loading="lazy"
          :alt="page.statement.alt"
          class="w-full aspect-[3/2] object-cover rounded-2xl md:rounded-3xl bg-gray-100"
          />
        </picture>
        <div>
          <h2 class="text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 tracking-tight leading-tight mb-5">
            {{ page.statement.heading }}
          </h2>
          <p class="text-base md:text-lg text-gray-500 font-light leading-relaxed max-w-md">
            {{ page.statement.text }}
          </p>
        </div>
      </div>
    </div>

    <!-- Cafés, each opening in Google Maps -->
    <PageSection
      v-if="page.cafes"
      anchor="cafes"
      :label="page.cafes.label"
      :title="page.cafes.heading"
      :text="page.cafes.text"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-start">
        <ul class="border-t border-gray-200">
          <li v-for="cafe in cafes" :key="cafe.place" class="border-b border-gray-200">
            <a
              :href="cafe.mapUrl"
              :data-measure-place="cafe.place"
              target="_blank"
              rel="noopener"
              class="group flex items-center justify-between gap-4 py-4 text-lg font-light text-gray-900 hover:text-gray-500 transition-colors"
            >
              <span>{{ cafe.name }}<span class="sr-only"> ({{ labels.opensInMaps ?? "opens in Google Maps" }})</span></span>
              <svg class="w-4 h-4 text-gray-400 group-hover:text-gray-900 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </a>
          </li>
        </ul>
        <div>
          <picture>
            <source type="image/webp" :srcset="photoWebp(page.cafes.photo, 'wide')" sizes="(min-width: 1024px) 340px, 100vw" />
            <img
            v-bind="photo(page.cafes.photo, 'wide')"
            sizes="(min-width: 1024px) 340px, 100vw"
            width="2000"
            height="1333"
            loading="lazy"
            :alt="page.cafes.photoAlt"
            class="w-full aspect-[3/2] object-cover rounded-2xl bg-gray-900"
            />
          </picture>
          <p class="mt-4 text-sm text-gray-500 font-light leading-relaxed">{{ page.cafes.next }}</p>
        </div>
      </div>
    </PageSection>

    <!-- The menu, range by range: a drink on the range's own colour, or a wide photo.
         It runs the full width of the page so the cards have room. -->
    <section
      v-if="!page.ranges && company.productCategories && company.productCategories.length"
      id="menu"
      class="max-w-6xl mx-auto px-6 md:px-8 scroll-mt-24"
    >
      <div class="border-t border-gray-200 py-14 md:py-20">
      <div class="mb-8 md:mb-12 lg:flex lg:items-end lg:justify-between lg:gap-12">
        <div>
          <p data-label class="text-xs uppercase tracking-[0.15em] text-gray-400 font-medium mb-4">
            {{ page.menu?.label || "Products" }}
          </p>
          <h2 class="text-3xl md:text-4xl font-light tracking-tight text-gray-900 leading-tight">
            {{ page.menu?.heading || company.productSectionTitle || "Our products" }}
          </h2>
        </div>
        <p v-if="page.menu?.text" class="mt-4 lg:mt-0 text-base text-gray-500 font-light leading-relaxed max-w-md">
          {{ page.menu.text }}
        </p>
      </div>

      <div v-if="menuCutouts.length" class="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <component
          :is="cat.linked ? NuxtLink : 'div'"
          v-for="cat in menuCutouts"
          :key="cat._key"
          :to="cat.linked ? $lp(`/brands/${brandSlug}/${cat.slug.current}`) : undefined"
          class="group flex flex-col rounded-2xl md:rounded-3xl overflow-hidden"
          :class="cat.linked ? 'transition-shadow duration-300 hover:shadow-lg focus-visible:shadow-lg' : ''"
          :style="{ background: cat.card.tint }"
        >
          <div class="px-6 pt-7 md:pt-9">
            <img
              :src="`/photos/brands/${brandSlug}/menu-${cat.slug.current}.webp`"
              width="640"
              height="1000"
              loading="lazy"
              :alt="cat.card.alt"
              class="mx-auto h-44 sm:h-56 lg:h-64 w-auto object-contain"
              :class="cat.linked ? 'transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.03]' : ''"
            />
          </div>
          <div class="flex flex-col flex-1 p-4 md:p-6">
            <div class="flex items-center justify-between gap-3 mb-1.5">
              <h3 class="text-lg md:text-xl font-normal text-gray-900 tracking-tight">{{ cat.title }}</h3>
              <span
                v-if="cat.linked"
                class="w-8 h-8 md:w-9 md:h-9 flex-shrink-0 rounded-full bg-gray-900 text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 rtl:rotate-180"
                aria-hidden="true"
              >→</span>
            </div>
            <p class="text-[13px] md:text-sm text-gray-700 font-light leading-relaxed">{{ cat.card.line }}</p>
          </div>
        </component>
      </div>

      <div v-if="menuPhotos.length" class="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mt-3 md:mt-4">
        <component
          :is="cat.linked ? NuxtLink : 'div'"
          v-for="cat in menuPhotos"
          :key="cat._key"
          :to="cat.linked ? $lp(`/brands/${brandSlug}/${cat.slug.current}`) : undefined"
          class="group flex flex-col rounded-2xl md:rounded-3xl overflow-hidden bg-stone-100"
          :class="cat.linked ? 'transition-shadow duration-300 hover:shadow-lg focus-visible:shadow-lg' : ''"
        >
          <div class="overflow-hidden">
            <picture>
              <source type="image/webp" :srcset="photoWebp(cat.card.photo, 'wide')" sizes="(min-width: 1152px) 536px, (min-width: 768px) 46vw, 100vw" />
              <img
              v-bind="photo(cat.card.photo, 'wide')"
              sizes="(min-width: 1152px) 536px, (min-width: 768px) 46vw, 100vw"
              width="2000"
              height="1333"
              loading="lazy"
              :alt="cat.card.alt"
              class="w-full aspect-[3/2] object-cover"
              :class="cat.linked ? 'transition-transform duration-700 group-hover:scale-[1.03]' : ''"
              />
            </picture>
          </div>
          <div class="p-4 md:p-6">
            <div class="flex items-center justify-between gap-3 mb-1.5">
              <h3 class="text-lg md:text-xl font-normal text-gray-900 tracking-tight">{{ cat.title }}</h3>
              <span
                v-if="cat.linked"
                class="w-8 h-8 md:w-9 md:h-9 flex-shrink-0 rounded-full bg-gray-900 text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 rtl:rotate-180"
                aria-hidden="true"
              >→</span>
            </div>
            <p class="text-[13px] md:text-sm text-gray-700 font-light leading-relaxed">{{ cat.card.line }}</p>
          </div>
        </component>
      </div>

      <!-- Ranges with no picture yet keep a plain card -->
      <div
        v-if="menuPlain.length"
        class="grid grid-cols-1 sm:grid-cols-2 gap-px bg-gray-200 border border-gray-200 rounded-2xl overflow-hidden"
        :class="menuCutouts.length || menuPhotos.length ? 'mt-3 md:mt-4' : ''"
      >
        <component
          :is="cat.linked ? NuxtLink : 'div'"
          v-for="cat in menuPlain"
          :key="cat._key"
          :to="cat.linked ? $lp(`/brands/${brandSlug}/${cat.slug.current}`) : undefined"
          class="group bg-white p-6 md:p-8"
          :class="cat.linked ? 'hover:bg-stone-50 transition-colors' : ''"
        >
          <div class="flex items-center justify-between gap-4 mb-2">
            <h3 class="text-xl font-light text-gray-900 tracking-tight">{{ cat.title }}</h3>
            <span v-if="cat.linked" class="text-gray-400 group-hover:text-gray-900 transition-colors rtl:rotate-180" aria-hidden="true">→</span>
          </div>
          <p v-if="cat.description" class="text-sm text-gray-500 font-light leading-relaxed">{{ cat.description }}</p>
        </component>
      </div>
      </div>
    </section>

    <!-- Gift cards: the three real cards on the one dark band of the page -->
    <div v-if="page.gift" class="max-w-6xl mx-auto px-6 md:px-8 mb-14 md:mb-20">
      <div
        class="gift-band text-[#F4F4F4] rounded-2xl md:rounded-3xl p-7 md:p-14 grid grid-cols-1 md:grid-cols-[4fr_7fr] gap-8 md:gap-12 items-center"
      >
        <div class="flex flex-col items-start gap-4 md:gap-5">
          <p data-label class="text-xs uppercase tracking-[0.15em] font-medium">{{ page.gift.label }}</p>
          <h2 class="text-3xl md:text-4xl font-light tracking-tight leading-tight">{{ page.gift.heading }}</h2>
          <p class="text-base text-[#d6e2da] font-light leading-relaxed">{{ page.gift.text }}</p>
          <NuxtLink
            :to="$lp(`/brands/${brandSlug}/gift-card`)"
            class="inline-flex items-center h-11 px-6 mt-1 rounded-full bg-[#7FC56D] text-gray-900 text-sm font-medium hover:brightness-95 transition"
          >
            {{ page.gift.link }}
          </NuxtLink>
        </div>
        <GiftCardFan :label="page.gift.alt" />
      </div>
    </div>

    <!-- Franchising: Smoothie Season is the brand we franchise -->
    <div
      v-if="brandSlug === 'smoothie-season'"
      class="max-w-6xl mx-auto px-6 md:px-8 mb-12 md:mb-16"
    >
      <div
        class="border-t border-b border-gray-200 py-8 md:py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
      >
        <div>
          <h2 class="text-2xl md:text-3xl font-light text-gray-900 tracking-tight mb-2">
            {{ labels.franchiseHeading ?? "Bring Smoothie Season to your city." }}
          </h2>
          <p class="text-base text-gray-500 font-light leading-relaxed max-w-xl">
            {{
              labels.franchiseText ??
              "We work with local operators who fund and run their own cafés, with our recipes, supply and training behind them."
            }}
          </p>
        </div>
        <NuxtLink
          :to="$lp('/franchising')"
          class="inline-flex items-center gap-3 flex-shrink-0 text-sm font-medium text-gray-900 hover:text-gray-500 transition-colors"
        >
          <span>{{ labels.franchiseLink ?? "Smoothie Season franchise" }}</span>
          <span class="inline-block rtl:rotate-180" aria-hidden="true">→</span>
        </NuxtLink>
      </div>
    </div>

    <!-- The same quiet last line as every inner page -->
    <PageClosing v-if="page.closing" :text="page.closing.text" :links="page.closing.links" />
  </div>

  <!-- 404 -->
  <div v-else-if="company === null" class="pt-14 md:pt-16">
    <div class="max-w-6xl mx-auto px-6 md:px-8 py-20 text-center">
      <h1
        class="text-3xl md:text-4xl font-light text-gray-900 tracking-tight mb-5"
      >
        Company not found
      </h1>
      <p class="text-base text-gray-500 font-light mb-8">
        The company you're looking for doesn't exist or has been moved.
      </p>
      <NuxtLink
        :to="$lp('/brands')"
        class="inline-block bg-gray-900 text-white px-8 py-3.5 text-sm font-medium hover:bg-gray-800 transition-colors rounded-full"
      >
        Browse Brands
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
import { useSanityQuery } from "~/composables/useSanity";
import { brandCopy } from "~/utils/brands";
import { brandPages, brandPageIn, brandPageLabels, brandPhoto, brandPhotoWebp } from "~/utils/brandPages";
import { TRANSLATED_BRANDS } from "~/utils/locales";
import { NuxtLink } from "#components";
import { SITE_URL, pageHead, missingPageHead, jsonLd, breadcrumbLd } from "~/utils/seo";

const props = defineProps({
  brandSlug: {
    type: String,
    required: true,
  },
});

// A brand with its own page copy (brandPages) needs only its name, its
// Instagram link and its ranges from the content system. Any other brand
// falls back to the text stored there.
// `items` is how many products a range holds: a range with none is shown
// without a link, because its own page would be empty.
const hasPageCopy = Boolean(brandPages[props.brandSlug]);
const brandFields = hasPageCopy
  ? `_id, name, slug, category, instagramUrl,
    productCategories[] { _key, name, slug, "items": count(products) }`
  : `_id, name, slug, category, description, sector, founded, location, instagramUrl,
    aboutHeading, aboutBody, productSectionTitle,
    productCategories[] { _key, name, slug, description, "items": count(products) }`;

// The page's language, and its words in that language.
const { locale, lp, text, localizedHead } = useLocale();
const chrome = text("chrome");
const labels = computed(() => brandPageLabels(locale.value.code));
const isTranslated = TRANSLATED_BRANDS.includes(props.brandSlug);

const { data: company, error: loadError } = await useSanityQuery(
  `brand-${props.brandSlug}`,
  `*[_type == "brand" && slug.current == $slug][0] { ${brandFields} }`,
  { slug: props.brandSlug },
);

function extractText(block) {
  if (!block.children) return "";
  return block.children.map((child) => child.text).join("");
}

// What this page says and shows. A brand without an entry falls back to its
// own text from the content system and simply has no photos.
const page = computed(() => brandPageIn(props.brandSlug, locale.value.code) || {});
const displayName = computed(
  () => page.value.name || brandCopy[props.brandSlug]?.name || company.value?.name,
);

const facts = computed(() => {
  if (page.value.facts) return page.value.facts;
  const brand = company.value || {};
  return [
    { label: "Sector", value: brand.sector },
    { label: "Founded", value: brand.founded },
    { label: "Location", value: brand.location },
  ].filter((fact) => fact.value);
});

const about = computed(() => {
  if (page.value.about) return page.value.about;
  const brand = company.value || {};
  return { heading: brand.aboutHeading, paragraphs: (brand.aboutBody || []).map(extractText) };
});

const photo = (name, shape) => brandPhoto(props.brandSlug, name, shape);
const photoWebp = (name, shape) => brandPhotoWebp(props.brandSlug, name, shape);

// How many products each range holds, by the range's address.
const itemsIn = computed(() =>
  Object.fromEntries(
    (company.value?.productCategories || []).map((cat) => [cat.slug?.current, cat.items || 0]),
  ),
);

// The menu ranges, each with the picture and line this page gives it, its
// name in the page's language, and whether it has a page of its own to open.
const menuRanges = computed(() =>
  (company.value?.productCategories || []).map((cat) => {
    const card = page.value.menu?.ranges?.[cat.slug?.current] || null;
    return { ...cat, card, title: card?.name || cat.name, linked: (cat.items || 0) > 0 };
  }),
);

// The ranges shown with a photo each (Gravaa, Pyarra).
const rangeItems = computed(() =>
  (page.value.ranges?.items || []).map((range) => ({
    ...range,
    linked: Boolean(range.category) && itemsIn.value[range.category] > 0,
  })),
);

// The cafés: the name in the page's language on screen, and the English name
// kept for counting which café's map is opened.
const cafes = computed(() =>
  (page.value.cafes?.open || []).map((cafe, index) => ({
    ...cafe,
    place: brandPages[props.brandSlug]?.cafes?.open?.[index]?.name || cafe.name,
  })),
);
const menuCutouts = computed(() => menuRanges.value.filter((cat) => cat.card?.cutout));
const menuPhotos = computed(() => menuRanges.value.filter((cat) => cat.card?.photo));
const menuPlain = computed(() => menuRanges.value.filter((cat) => !cat.card));

// The clips are silent and short. Each one loads and plays only while it is on
// screen, and none starts by itself for a visitor who has asked for reduced motion.
let clipObserver = null;
onMounted(() => {
  const clips = [...document.querySelectorAll("video[data-brand-clip]")];
  if (!clips.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    clips.forEach((clip) => (clip.controls = true));
    return;
  }
  clipObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.play().catch(() => {});
        else entry.target.pause();
      }
    },
    { threshold: 0.35 },
  );
  clips.forEach((clip) => clipObserver.observe(clip));
});
onBeforeUnmount(() => clipObserver?.disconnect());

// Search and sharing tags. The title and description come from the shared
// brand copy, so the page is described the same way everywhere.
const brandSeo = computed(() => brandCopy[props.brandSlug] || {});

usePageStatus({ missing: !company.value, failed: Boolean(loadError.value) });

useHead(() => {
  if (!company.value) return missingPageHead();
  const name = displayName.value;
  const path = `/brands/${props.brandSlug}`;
  const description =
    page.value.seoDescription || brandSeo.value.seoDescription || company.value.description;
  // A translated brand page names its other languages; any other brand page
  // exists in English only.
  const head = isTranslated ? localizedHead : pageHead;
  return {
    ...head({
      title: page.value.seoTitle || brandSeo.value.seoTitle || `${name} | Banzab Co.`,
      description,
      path,
      ...(page.value.hero ? { image: `${SITE_URL}${photo(page.value.hero.photo, "wide").src}` } : {}),
    }),
    script: [
      jsonLd({
        "@type": "Brand",
        name,
        url: `${SITE_URL}${isTranslated ? lp(path) : path}`,
        description,
        ...(isTranslated ? { inLanguage: locale.value.hreflang } : {}),
        ...(company.value.instagramUrl ? { sameAs: [company.value.instagramUrl] } : {}),
      }),
      breadcrumbLd([
        { name: "Banzab Co.", path: lp("/") },
        { name: chrome.value.nav?.brands ?? "Brands", path: lp("/brands") },
        { name, path: isTranslated ? lp(path) : path },
      ]),
    ],
  };
});
</script>
