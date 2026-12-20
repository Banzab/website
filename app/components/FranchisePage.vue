<template>
  <!-- One layout for the franchising page in every language. The words come
       from utils/franchising.js; `locale` picks the language. -->
  <div class="pt-14 md:pt-16">
    <PageHeader :eyebrow="t.eyebrow" :title="t.title" :intro="t.intro">
      <div class="flex flex-wrap items-center gap-x-8 gap-y-4">
        <a
          href="#enquiry"
          class="inline-block bg-brand-amber text-gray-900 px-8 py-3.5 text-sm font-medium hover:brightness-95 transition rounded-full"
        >
          {{ t.startCta }}
        </a>
        <a
          href="#how-it-works"
          class="inline-flex items-center gap-3 text-sm font-medium text-gray-900 hover:text-gray-500 transition-colors"
        >
          {{ t.howCta }}
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </PageHeader>

    <!-- Figures -->
    <div class="max-w-6xl mx-auto px-6 md:px-8 mb-4">
      <dl class="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-gray-200">
        <div
          v-for="figure in t.figures"
          :key="figure.label"
          class="p-6 md:p-8 border-b border-r border-gray-200"
        >
          <dd class="text-4xl md:text-5xl font-light text-gray-900 tracking-tight mb-3">
            {{ figure.value }}
          </dd>
          <dt class="text-xs uppercase tracking-[0.12em] text-gray-400 font-medium leading-relaxed">
            {{ figure.label }}
          </dt>
        </div>
      </dl>
    </div>

    <!-- The cafés as they are today -->
    <div class="max-w-6xl mx-auto px-6 md:px-8 mt-6 md:mt-8 mb-2 grid grid-cols-3 gap-2 md:gap-4">
      <img
        v-for="photo in photos"
        :key="photo.file"
        :src="`/photos/${photo.file}-1000.jpg`"
        :srcset="`/photos/${photo.file}-500.jpg 500w, /photos/${photo.file}-1000.jpg 1000w`"
        sizes="(min-width: 1024px) 380px, 33vw"
        width="1000"
        height="1250"
        loading="lazy"
        :alt="photo.alt"
        class="aspect-[4/5] w-full object-cover rounded-xl md:rounded-2xl"
      />
    </div>

    <PageSection :label="t.why.label" :title="t.why.title" :text="t.why.text">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
        <div v-for="item in t.why.items" :key="item.title">
          <h3 class="text-xl font-light text-gray-900 tracking-tight mb-3">{{ item.title }}</h3>
          <p class="text-sm md:text-base text-gray-500 font-light leading-relaxed">{{ item.text }}</p>
        </div>
      </div>
    </PageSection>

    <PageSection :label="t.support.label" :title="t.support.title" :text="t.support.text">
      <div class="grid grid-cols-1 md:grid-cols-2 border-t border-l border-gray-200">
        <div
          v-for="item in t.support.items"
          :key="item.title"
          class="p-6 md:p-8 border-b border-r border-gray-200"
        >
          <h3 class="text-lg font-light text-gray-900 tracking-tight mb-2">{{ item.title }}</h3>
          <p class="text-sm text-gray-500 font-light leading-relaxed">{{ item.text }}</p>
        </div>
      </div>
    </PageSection>

    <PageSection :label="t.partner.label" :title="t.partner.title">
      <div class="space-y-0">
        <div
          v-for="(item, index) in t.partner.items"
          :key="item.title"
          class="py-6"
          :class="index > 0 ? 'border-t border-gray-100' : 'pt-0'"
        >
          <h3 class="text-xl font-light text-gray-900 tracking-tight mb-2">{{ item.title }}</h3>
          <p class="text-sm md:text-base text-gray-500 font-light leading-relaxed max-w-xl">{{ item.text }}</p>
        </div>
      </div>
    </PageSection>

    <PageSection anchor="how-it-works" :label="t.process.label" :title="t.process.title">
      <ol>
        <li
          v-for="(step, index) in t.process.steps"
          :key="step.title"
          class="grid grid-cols-[3rem_1fr] md:grid-cols-[5rem_1fr] gap-4 md:gap-8 py-6"
          :class="index > 0 ? 'border-t border-gray-100' : 'pt-0'"
        >
          <span class="text-2xl font-light text-gray-400 tracking-tight">0{{ index + 1 }}</span>
          <div>
            <h3 class="text-xl font-light text-gray-900 tracking-tight mb-2">{{ step.title }}</h3>
            <p class="text-sm md:text-base text-gray-500 font-light leading-relaxed max-w-xl">{{ step.text }}</p>
          </div>
        </li>
      </ol>
      <p class="mt-8 text-sm text-gray-500 font-light leading-relaxed max-w-xl">
        {{ t.process.note }}
      </p>
    </PageSection>

    <!-- Enquiry -->
    <PageSection
      anchor="enquiry"
      :label="t.enquiry.label"
      :title="t.enquiry.title"
      :text="t.enquiry.text"
    >
      <template #aside>
        <div class="mt-6 flex flex-col gap-2 text-sm font-medium text-gray-900">
          <a href="https://wa.me/9647504005558" target="_blank" rel="noopener" class="hover:text-gray-500 transition-colors">
            {{ t.enquiry.whatsapp }} <span dir="ltr">+964 750 400 5558</span> {{ arrow }}
          </a>
          <a href="mailto:contact@banzab.com" class="hover:text-gray-500 transition-colors">
            <span dir="ltr">contact@banzab.com</span> {{ arrow }}
          </a>
        </div>
      </template>

      <div v-if="sent" class="rounded-3xl bg-stone-50 p-8 md:p-10" role="status">
        <h3 class="text-2xl font-light text-gray-900 tracking-tight mb-3">{{ t.enquiry.sentTitle }}</h3>
        <p class="text-base text-gray-500 font-light leading-relaxed max-w-lg">
          {{ t.enquiry.sentText }}
        </p>
      </div>

      <form v-else class="space-y-6" @submit.prevent="submit">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div v-for="field in textFields" :key="field.key">
            <label :for="`fr-${field.key}`" class="form-label">{{ t.enquiry.fields[field.key] }}</label>
            <input
              :id="`fr-${field.key}`"
              v-model="form[field.key]"
              :type="field.type"
              :required="field.required"
              :autocomplete="field.autocomplete"
              :dir="field.ltr ? 'ltr' : undefined"
              class="form-input"
              :class="{ 'text-right': rtl && field.ltr }"
            />
          </div>
        </div>
        <div>
          <label for="fr-sites" class="form-label">{{ t.enquiry.sitesLabel }}</label>
          <select id="fr-sites" v-model="form.sites" class="form-input">
            <option v-for="(option, index) in t.enquiry.sites" :key="option" :value="index">
              {{ option }}
            </option>
          </select>
        </div>
        <div>
          <label for="fr-experience" class="form-label">
            {{ t.enquiry.experienceLabel }}
          </label>
          <textarea id="fr-experience" v-model="form.experience" rows="5" required class="form-input resize-none"></textarea>
        </div>
        <!-- Left empty by people; filled by automated spam -->
        <input v-model="form.website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" class="hidden" />

        <div v-if="failed" class="rounded-2xl bg-stone-50 p-6" role="alert">
          <p class="text-sm text-gray-900 font-light mb-4">
            {{ t.enquiry.failed }}
          </p>
          <div class="flex flex-wrap gap-3">
            <a
              :href="whatsappLink"
              target="_blank"
              rel="noopener"
              class="inline-flex items-center h-10 bg-gray-900 text-white px-5 text-sm font-medium hover:bg-gray-800 transition-colors rounded-full"
            >
              {{ t.enquiry.sendWhatsapp }}
            </a>
            <a
              :href="mailLink"
              class="inline-flex items-center h-10 border border-gray-300 text-gray-900 px-5 text-sm font-medium hover:border-gray-900 transition-colors rounded-full"
            >
              {{ t.enquiry.sendEmail }}
            </a>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
          <button
            type="submit"
            :disabled="sending"
            class="inline-block bg-gray-900 text-white px-10 py-3.5 text-sm font-medium hover:bg-gray-800 transition-colors rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ sending ? t.enquiry.sending : t.enquiry.send }}
          </button>
          <p class="text-xs text-gray-400 font-light">
            {{ t.enquiry.privacyBefore }}
            <NuxtLink :to="$lp('/privacy')" class="underline hover:text-gray-900">{{ t.enquiry.privacyLink }}</NuxtLink>{{ t.enquiry.privacyAfter }}
          </p>
        </div>
      </form>
    </PageSection>

    <PageSection :label="t.questions.label" :title="t.questions.title">
      <div>
        <details
          v-for="(item, index) in t.questions.items"
          :key="item.q"
          class="group py-5"
          :class="index > 0 ? 'border-t border-gray-100' : 'pt-0'"
        >
          <summary class="flex cursor-pointer list-none items-center justify-between gap-6 text-lg md:text-xl font-light text-gray-900 tracking-tight">
            {{ item.q }}
            <span class="text-gray-400 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <p class="mt-3 text-sm md:text-base text-gray-500 font-light leading-relaxed max-w-xl">{{ item.a }}</p>
        </details>
      </div>
    </PageSection>

    <PageClosing
      :text="t.closing.text"
      :links="[
        { label: t.closing.brands, to: '/brands' },
        { label: t.closing.contact, to: '/contact' },
      ]"
    />
  </div>
</template>

<script setup>
import { jsonLd, breadcrumbLd } from "~/utils/seo";
import { franchiseCopy } from "~/utils/franchising";

// The language comes from the page address (/franchising, /ku/…, /ar/…).
const { locale, rtl: isRtl, lp, localizedHead } = useLocale();
const t = franchiseCopy[locale.value.code] || franchiseCopy.en;
const rtl = isRtl.value;
const arrow = rtl ? "←" : "→";
const path = "/franchising";

const photos = [
  { file: "cafe-interior", alt: "Inside a Smoothie Season café" },
  { file: "barista-latte-art", alt: "A Smoothie Season barista pouring latte art" },
  { file: "cafe-guests", alt: "Guests at a table outside a Smoothie Season café" },
];

const textFields = [
  { key: "name", type: "text", required: true, autocomplete: "name" },
  { key: "phone", type: "tel", required: true, autocomplete: "tel", ltr: true },
  { key: "email", type: "email", required: true, autocomplete: "email", ltr: true },
  { key: "company", type: "text", required: false, autocomplete: "organization" },
  { key: "city", type: "text", required: true, autocomplete: "off" },
  { key: "investment", type: "text", required: false, autocomplete: "off" },
];

// `sites` holds the position of the chosen answer, so the team always reads
// the answer in English whatever language the visitor used.
const form = reactive({
  name: "", phone: "", email: "", company: "", city: "", investment: "",
  sites: 0, experience: "", website: "",
});
const sending = ref(false);
const { $measure } = useNuxtApp();
const sent = ref(false);
const failed = ref(false);

const sitesAnswer = computed(() => franchiseCopy.en.enquiry.sites[form.sites]);

// If the page cannot send the enquiry, the visitor can still send what they
// typed in one tap, through their own WhatsApp or email app.
const enquiryText = computed(() =>
  [
    "Franchise enquiry",
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    `Email: ${form.email}`,
    form.company ? `Company: ${form.company}` : "",
    `Target city: ${form.city}`,
    form.investment ? `Available investment range: ${form.investment}` : "",
    `Sites to propose: ${sitesAnswer.value}`,
    "",
    form.experience,
  ]
    .filter((line, index) => line || index === 8)
    .join("\n"),
);
const whatsappLink = computed(
  () => `https://wa.me/9647504005558?text=${encodeURIComponent(enquiryText.value)}`,
);
const mailLink = computed(
  () =>
    `mailto:contact@banzab.com?subject=${encodeURIComponent(`Franchise enquiry: ${form.city}`)}&body=${encodeURIComponent(enquiryText.value)}`,
);

// Sends the enquiry through the same mail route as the contact form.
async function submit() {
  if (form.website) {
    sent.value = true; // automated spam: accept quietly, send nothing
    return;
  }
  sending.value = true;
  failed.value = false;
  try {
    await $fetch("/api/contact", {
      method: "POST",
      body: {
        type: "Franchising",
        firstName: form.name,
        email: form.email,
        phone: form.phone,
        company: form.company,
        subject: `Franchise enquiry: ${form.city} (${form.name})`,
        message: [
          `Target city: ${form.city}`,
          `Available investment range: ${form.investment || "not given"}`,
          `Sites to propose: ${sitesAnswer.value}`,
          `Page language: ${t.languageName}`,
          "",
          "Operating experience, and who would run the business:",
          form.experience,
        ].join("\n"),
      },
    });
    sent.value = true;
    $measure("Enquiry sent", { form: "franchise", language: t.languageName });
  } catch {
    failed.value = true;
  } finally {
    sending.value = false;
  }
}

useHead({
  ...localizedHead({
    title: t.seo.title,
    description: t.seo.description,
    path,
  }),
  script: [
    jsonLd({
      "@type": "FAQPage",
      inLanguage: t.lang,
      mainEntity: t.questions.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    }),
    breadcrumbLd([
      { name: "Banzab Co.", path: "/" },
      { name: t.eyebrow, path: lp(path) },
    ]),
  ],
});
</script>
