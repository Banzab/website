<template>
  <div class="pt-14 md:pt-16">
    <PageHeader
      eyebrow="Smoothie Season franchise"
      title="Bring Smoothie Season to your city."
      intro="You fund and run the local business. We bring the brand, the recipes, an approved supply network, training and opening support."
    >
      <div class="flex flex-wrap items-center gap-x-8 gap-y-4">
        <a
          href="#enquiry"
          class="inline-block bg-brand-amber text-gray-900 px-8 py-3.5 text-sm font-medium hover:brightness-95 transition rounded-full"
        >
          Start a conversation
        </a>
        <a
          href="#how-it-works"
          class="inline-flex items-center gap-3 text-sm font-medium text-gray-900 hover:text-gray-500 transition-colors"
        >
          How it works
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </PageHeader>

    <!-- Figures -->
    <div class="max-w-6xl mx-auto px-6 md:px-8 mb-4">
      <dl class="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-gray-200">
        <div
          v-for="figure in figures"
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

    <PageSection
      label="Why now"
      title="Why we franchise."
      text="We have an operating model we can teach. A partner brings local knowledge, capital and a team that is present every day. We concentrate on what has to travel well: recipes, supply, training and quality checks."
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
        <div v-for="item in reasons" :key="item.title">
          <h3 class="text-xl font-light text-gray-900 tracking-tight mb-3">{{ item.title }}</h3>
          <p class="text-sm md:text-base text-gray-500 font-light leading-relaxed">{{ item.text }}</p>
        </div>
      </div>
    </PageSection>

    <PageSection
      label="Our part"
      title="What a partner gets."
      text="You fund the premises and the build-out, hire the team and run the business. This is what comes from us."
    >
      <div class="grid grid-cols-1 md:grid-cols-2 border-t border-l border-gray-200">
        <div
          v-for="item in support"
          :key="item.title"
          class="p-6 md:p-8 border-b border-r border-gray-200"
        >
          <h3 class="text-lg font-light text-gray-900 tracking-tight mb-2">{{ item.title }}</h3>
          <p class="text-sm text-gray-500 font-light leading-relaxed">{{ item.text }}</p>
        </div>
      </div>
    </PageSection>

    <PageSection label="Your part" title="Who we are looking for.">
      <div class="space-y-0">
        <div
          v-for="(item, index) in partner"
          :key="item.title"
          class="py-6"
          :class="index > 0 ? 'border-t border-gray-100' : 'pt-0'"
        >
          <h3 class="text-xl font-light text-gray-900 tracking-tight mb-2">{{ item.title }}</h3>
          <p class="text-sm md:text-base text-gray-500 font-light leading-relaxed max-w-xl">{{ item.text }}</p>
        </div>
      </div>
    </PageSection>

    <PageSection anchor="how-it-works" label="The process" title="How it works.">
      <ol>
        <li
          v-for="(step, index) in steps"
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
        Cafés come in three formats: a kiosk, a neighbourhood café and a full
        café. Territory availability, fees and support terms are discussed
        individually.
      </p>
    </PageSection>

    <!-- Enquiry -->
    <PageSection
      anchor="enquiry"
      label="Franchise enquiry"
      title="Start a conversation."
      text="A few details are enough to begin, and you do not need a site under lease. We reply by WhatsApp or email, usually within 2 to 3 hours in office hours."
    >
      <template #aside>
        <div class="mt-6 flex flex-col gap-2 text-sm font-medium text-gray-900">
          <a href="https://wa.me/9647504005558" target="_blank" rel="noopener" class="hover:text-gray-500 transition-colors">
            WhatsApp +964 750 400 5558 →
          </a>
          <a href="mailto:contact@banzab.com" class="hover:text-gray-500 transition-colors">
            contact@banzab.com →
          </a>
        </div>
      </template>

      <div v-if="sent" class="rounded-3xl bg-stone-50 p-8 md:p-10" role="status">
        <h3 class="text-2xl font-light text-gray-900 tracking-tight mb-3">Thank you. Your enquiry is with us.</h3>
        <p class="text-base text-gray-500 font-light leading-relaxed max-w-lg">
          We usually reply within 2 to 3 hours, Sunday to Thursday, 9 am to 5 pm.
        </p>
      </div>

      <form v-else class="space-y-6" @submit.prevent="submit">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div v-for="field in textFields" :key="field.key">
            <label :for="`fr-${field.key}`" class="form-label">{{ field.label }}</label>
            <input
              :id="`fr-${field.key}`"
              v-model="form[field.key]"
              :type="field.type"
              :required="field.required"
              :autocomplete="field.autocomplete"
              class="form-input"
            />
          </div>
        </div>
        <div>
          <label for="fr-sites" class="form-label">Do you have sites to propose?</label>
          <select id="fr-sites" v-model="form.sites" class="form-input">
            <option>Not yet</option>
            <option>Yes, one site</option>
            <option>Yes, several</option>
          </select>
        </div>
        <div>
          <label for="fr-experience" class="form-label">
            Your operating experience, and who would run the business
          </label>
          <textarea id="fr-experience" v-model="form.experience" rows="5" required class="form-input resize-none"></textarea>
        </div>
        <!-- Left empty by people; filled by automated spam -->
        <input v-model="form.website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" class="hidden" />

        <div v-if="failed" class="rounded-2xl bg-stone-50 p-6" role="alert">
          <p class="text-sm text-gray-900 font-light mb-4">
            {{ failedText }}
          </p>
          <div class="flex flex-wrap gap-3">
            <a
              :href="whatsappLink"
              target="_blank"
              rel="noopener"
              class="inline-flex items-center h-10 bg-gray-900 text-white px-5 text-sm font-medium hover:bg-gray-800 transition-colors rounded-full"
            >
              Send on WhatsApp
            </a>
            <a
              :href="mailLink"
              class="inline-flex items-center h-10 border border-gray-300 text-gray-900 px-5 text-sm font-medium hover:border-gray-900 transition-colors rounded-full"
            >
              Send by email
            </a>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
          <button
            type="submit"
            :disabled="sending"
            class="inline-block bg-gray-900 text-white px-10 py-3.5 text-sm font-medium hover:bg-gray-800 transition-colors rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ sending ? "Sending…" : "Send enquiry" }}
          </button>
          <p class="text-xs text-gray-400 font-light">
            We use your details only to reply. See our
            <NuxtLink to="/privacy" class="underline hover:text-gray-900">privacy policy</NuxtLink>.
          </p>
        </div>
      </form>
    </PageSection>

    <PageSection label="Questions" title="What partners ask first.">
      <div>
        <details
          v-for="(item, index) in questions"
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
      text="Not looking for a franchise? Our brands also work with retailers, cafés and event organisers."
      :links="[
        { label: 'Our brands', to: '/brands' },
        { label: 'Get in touch', to: '/contact' },
      ]"
    />
  </div>
</template>

<script setup>
import { pageHead } from "~/utils/seo";

const figures = [
  { value: "12", label: "Cafés open or under construction" },
  { value: "3", label: "Café formats, from kiosk to full café" },
  { value: "1", label: "Company that owns and runs them" },
  { value: "2019", label: "First café opened, at 32 Park" },
];

const reasons = [
  { title: "A brand people know", text: "Founded in Erbil in 2019 and grown café by café, with regulars who have been coming since the first stand." },
  { title: "A menu that brings them back", text: "Smoothies, coffee, matcha and protein shakes, all made when the customer orders." },
  { title: "A system, not just a logo", text: "The same recipes, training and reporting in every café." },
  { title: "Run by operators", text: "We own and run every café ourselves today, so we know what a partner will face before they do." },
];

const support = [
  { title: "Site assessment", text: "We assess the sites you propose before anything is signed." },
  { title: "Design and equipment", text: "We review the café design and the equipment list with you." },
  { title: "Recipes and training", text: "Your baristas train in our Erbil cafés on the recipes we use every day." },
  { title: "Approved supply", text: "One approved network for ingredients and packaging, coordinated by us." },
  { title: "Opening support", text: "Experienced baristas from our team work beside yours through the opening." },
  { title: "Systems", text: "Our sales and reporting system from day one, and the rewards app when it launches." },
];

const partner = [
  { title: "A local operator", text: "You can explain why one neighbourhood is right for the first café, and who will manage each shift." },
  { title: "Capital and a manager", text: "Funding for the fit-out, equipment, opening stock and working capital, and a manager accountable for daily operations." },
  { title: "Comfortable with our way", text: "You want to use our recipes and sourcing, and you are happy to share operating results. It is not for anyone seeking passive income or guaranteed returns." },
];

const steps = [
  { title: "Introduce yourself", text: "Send a company profile and the city you have in mind." },
  { title: "Call and review", text: "An introductory call, then a review of your management and funding." },
  { title: "Territory and agreement", text: "We propose a territory and agree the terms for it." },
  { title: "Site, build, open", text: "Site approval, design and fit-out, recruitment, training and opening checks." },
];

const questions = [
  { q: "Which cities are available?", a: "Our focus is Iraq, and we also hear from operators elsewhere in the region. Tell us your city and we will tell you where it stands." },
  { q: "How much does a Smoothie Season franchise cost?", a: "It depends on the city and the kind of store. We share full figures after the first conversation." },
  { q: "Do I need food and beverage experience?", a: "We prefer retail or food-service experience, and we need a local manager who is accountable every day." },
  { q: "Can I open more than one café?", a: "Yes. A territory is developed café by café, and exclusivity depends on the openings we agree together." },
];

const textFields = [
  { key: "name", label: "Full name", type: "text", required: true, autocomplete: "name" },
  { key: "phone", label: "Phone or WhatsApp", type: "tel", required: true, autocomplete: "tel" },
  { key: "email", label: "Email", type: "email", required: true, autocomplete: "email" },
  { key: "company", label: "Company", type: "text", required: false, autocomplete: "organization" },
  { key: "city", label: "Target city", type: "text", required: true, autocomplete: "off" },
  { key: "investment", label: "Available investment range", type: "text", required: false, autocomplete: "off" },
];

const form = reactive({
  name: "", phone: "", email: "", company: "", city: "", investment: "",
  sites: "Not yet", experience: "", website: "",
});
const sending = ref(false);
const sent = ref(false);
const failed = ref(false);

// If the page cannot send the enquiry, the visitor can still send what they
// typed in one tap, through their own WhatsApp or email app.
const failedText =
  "Your enquiry could not be sent from this page. Nothing is lost: send it in one tap instead.";
const enquiryText = computed(() =>
  [
    "Franchise enquiry",
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    `Email: ${form.email}`,
    form.company ? `Company: ${form.company}` : "",
    `Target city: ${form.city}`,
    form.investment ? `Available investment range: ${form.investment}` : "",
    `Sites to propose: ${form.sites}`,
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
          `Sites to propose: ${form.sites}`,
          "",
          "Operating experience, and who would run the business:",
          form.experience,
        ].join("\n"),
      },
    });
    sent.value = true;
  } catch {
    failed.value = true;
  } finally {
    sending.value = false;
  }
}

useHead({
  ...pageHead({
    title: "Smoothie Season Franchise | Banzab Co.",
    description:
      "Bring Smoothie Season to your city. What a franchise partner gets, who we are looking for, how the process works, and how to start a conversation.",
    path: "/franchising",
  }),
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: questions.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      }),
    },
  ],
});
</script>
