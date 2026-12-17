<template>
  <div class="pt-14 md:pt-16">
    <PageHeader
      :eyebrow="page?.eyebrow || 'Our story'"
      :title="page?.heading || 'A hill above the Great Zab.'"
      :intro="page?.subtitle || ''"
    />

    <!-- Where the name comes from -->
    <PageSection :label="L.nameLabel ?? 'The name'" :title="L.nameTitle ?? 'Where Banzab comes from.'">
      <div class="space-y-6 max-w-2xl">
        <template v-if="page?.storyBody?.length">
          <p
            v-for="block in page.storyBody"
            :key="block._key"
            class="text-base md:text-lg text-gray-500 font-light leading-relaxed"
            v-html="renderBlock(block)"
          ></p>
        </template>
        <p
          v-else
          class="text-base md:text-lg text-gray-500 font-light leading-relaxed"
        >
          “Ban” means top. “Zab” is the Great Zab, the river below our
          founder’s village on the outskirts of Erbil. The company is named
          after the hill that looks over that water.
        </p>
      </div>
      <!-- Where it started: the first kiosk, as an illustration -->
      <figure class="mt-10 md:mt-12 max-w-md">
        <img
          src="/photos/first-kiosk-illustration-960.jpg"
          srcset="/photos/first-kiosk-illustration-600.jpg 600w, /photos/first-kiosk-illustration-960.jpg 960w"
          sizes="(min-width: 640px) 448px, 100vw"
          width="960"
          height="1280"
          loading="lazy"
          alt="An illustration of the first Smoothie Season kiosk, under trees"
          class="w-full rounded-2xl border border-gray-200"
        />
        <figcaption class="mt-3 text-sm font-light text-gray-400">
          {{ L.kioskCaption ?? "An illustration of the first Smoothie Season kiosk, which opened at 32 Park in Erbil and has since been remodelled." }}
        </figcaption>
      </figure>
    </PageSection>

    <!-- Founder -->
    <PageSection
      v-if="page?.founderQuote"
      :label="L.founderLabel ?? 'From the founder'"
      :title="page?.founderName || 'Dzhwar Zirary'"
      :text="page?.founderTitle || 'Founder & CEO'"
    >
      <div class="flex flex-col md:flex-row md:items-center gap-8 md:gap-12">
        <img
          v-if="page?.founderImage"
          :src="urlFor(page.founderImage).width(560).height(560).fit('crop').auto('format').url()"
          :alt="page?.founderName || 'Founder of Banzab'"
          loading="lazy"
          class="w-40 h-40 md:w-56 md:h-56 rounded-3xl object-cover flex-shrink-0 bg-stone-100"
        />
        <blockquote
          class="text-2xl md:text-3xl font-light text-gray-900 leading-snug tracking-tight max-w-xl"
        >
          “{{ page.founderQuote }}”
        </blockquote>
      </div>
    </PageSection>

    <!-- How we build -->
    <PageSection
      v-if="page?.values?.length"
      :label="page?.valuesEyebrow || 'Our approach'"
      :title="L.approachTitle ?? 'How we build.'"
    >
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
        <div v-for="value in page.values" :key="value._key">
          <h3 class="text-xl font-light text-gray-900 tracking-tight mb-3">
            {{ value.title }}
          </h3>
          <p class="text-sm md:text-base text-gray-500 font-light leading-relaxed">
            {{ value.description }}
          </p>
        </div>
      </div>
    </PageSection>

    <!-- The journey -->
    <PageSection
      v-if="page?.milestones?.length"
      :label="page?.timelineEyebrow || 'Our journey'"
      :title="L.journeyTitle ?? 'The journey so far.'"
    >
      <ol>
        <li
          v-for="(milestone, index) in page.milestones"
          :key="milestone._key"
          class="grid grid-cols-[5.5rem_1fr] md:grid-cols-[8rem_1fr] gap-4 md:gap-8 py-6"
          :class="index > 0 ? 'border-t border-gray-100' : 'pt-0'"
        >
          <span class="text-2xl font-light text-gray-900 tracking-tight">
            {{ milestone.year }}
          </span>
          <p class="text-base text-gray-500 font-light leading-relaxed max-w-xl">
            {{ milestone.description }}
          </p>
        </li>
      </ol>
    </PageSection>

    <PageClosing
      :text="
        page?.ctaDescription ||
        'Bring Smoothie Season to your city, stock our products, or serve our coffee.'
      "
      :links="[
        { label: L.franchising ?? 'Franchising', to: '/franchising' },
        { label: L.getInTouch ?? 'Get in touch', to: '/contact' },
      ]"
    />
  </div>
</template>

<script setup>
import { useSanityQuery } from "~/composables/useSanity";
import { urlFor } from "~/utils/sanity";

const { data: englishPage } = await useSanityQuery(
  "about-page",
  `*[_type == "aboutPage"][0] {
    eyebrow,
    heading,
    subtitle,
    storyBody,
    founderQuote,
    founderName,
    founderTitle,
    founderImage,
    valuesEyebrow,
    values,
    timelineEyebrow,
    milestones,
    ctaDescription
  }`,
);

// In Kurdish and Arabic the translated words are laid over the English record
// from the content system, so the page reads one object.
const { text, localizedHead } = useLocale();
const L = text("about");
const page = computed(() => {
  if (!L.value.heading) return englishPage.value;
  return {
    ...englishPage.value,
    ...L.value,
    storyBody: L.value.story.map((paragraph, index) => ({
      _key: `story-${index}`,
      children: [{ text: paragraph }],
    })),
    values: L.value.values.map((value, index) => ({ ...value, _key: `value-${index}` })),
    milestones: L.value.milestones.map((milestone, index) => ({ ...milestone, _key: `step-${index}` })),
  };
});

// Turns one paragraph of the story into safe HTML, keeping bold and italic.
function renderBlock(block) {
  if (!block.children) return "";
  return block.children
    .map((child) => {
      let text = (child.text || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
      if (child.marks?.includes("strong")) {
        text = `<strong class="font-normal text-gray-900">${text}</strong>`;
      }
      if (child.marks?.includes("em")) text = `<em>${text}</em>`;
      return text;
    })
    .join("");
}

useHead(() =>
  localizedHead({
    title: L.value.seoTitle ?? "Our Story | Banzab Co.",
    description:
      L.value.seoDescription ??
      "Banzab is named after a hill above the Great Zab river near Erbil. How the company began in 2018, opened its first café in 2019 and grew to three brands.",
    path: "/about",
  }),
);
</script>
