<template>
  <div class="pt-14 md:pt-16">
    <PageHeader
      :eyebrow="contactPage?.eyebrow || 'Contact'"
      :title="contactPage?.heading || 'Let’s talk.'"
      :intro="
        contactPage?.subtitle ||
        'WhatsApp and email are the quickest ways to reach us. We usually reply within 2 to 3 hours, Sunday to Thursday, 9 am to 5 pm.'
      "
    />

    <PageSection
      :label="contactPage?.formEyebrow || 'Send a message'"
      :title="L.formTitle ?? 'Write to us.'"
    >
      <template #aside>
        <dl class="mt-8 space-y-6 text-sm">
          <div>
            <dt class="form-label">{{ L.whatsapp ?? "WhatsApp" }}</dt>
            <dd>
              <a
                :href="`https://wa.me/${whatsappNumber}`"
                target="_blank"
                rel="noopener"
                class="text-gray-900 font-light hover:text-gray-500 transition-colors"
                ><span dir="ltr">{{ displayPhone || "+964 750 400 5558" }}</span></a
              >
            </dd>
          </div>
          <div>
            <dt class="form-label">{{ L.email ?? "Email" }}</dt>
            <dd>
              <a
                :href="`mailto:${displayEmail}`"
                class="text-gray-900 font-light hover:text-gray-500 transition-colors"
                >{{ displayEmail }}</a
              >
            </dd>
          </div>
          <div>
            <dt class="form-label">{{ L.office ?? "Head office" }}</dt>
            <dd class="text-gray-900 font-light leading-relaxed">
              {{ displayLocation }}
            </dd>
          </div>
          <div>
            <dt class="form-label">{{ L.officeHours ?? "Office hours" }}</dt>
            <dd class="text-gray-900 font-light">
              {{ L.hours ?? "Sunday to Thursday, 9 am to 5 pm" }}
            </dd>
          </div>
        </dl>
      </template>

      <form @submit.prevent="submitForm" class="space-y-6">
        <!-- Inquiry Type -->
        <div>
          <label
            class="block text-[11px] uppercase tracking-[0.12em] text-gray-400 font-medium mb-2"
          >
            {{ L.about ?? "What is this about?" }}
          </label>
          <select
            v-model="form.type"
            required
            class="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-900 font-light focus:ring-1 focus:ring-gray-900 focus:border-gray-900 transition-colors bg-white appearance-none"
          >
            <option value="">{{ L.selectType ?? "Select type..." }}</option>
            <option
              v-for="(type, index) in displayInquiryTypes"
              :key="type"
              :value="type">
              {{ L.types?.[index] ?? type }}
            </option>
          </select>
        </div>

        <!-- Name -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              class="block text-[11px] uppercase tracking-[0.12em] text-gray-400 font-medium mb-2"
            >
              {{ L.firstName ?? "First Name" }}
            </label>
            <input
              v-model="form.firstName"
              type="text"
              required
              class="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-900 font-light focus:ring-1 focus:ring-gray-900 focus:border-gray-900 transition-colors"
            />
          </div>
          <div>
            <label
              class="block text-[11px] uppercase tracking-[0.12em] text-gray-400 font-medium mb-2"
            >
              {{ L.lastName ?? "Last Name" }}
            </label>
            <input
              v-model="form.lastName"
              type="text"
              required
              class="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-900 font-light focus:ring-1 focus:ring-gray-900 focus:border-gray-900 transition-colors"
            />
          </div>
        </div>

        <!-- Email & Phone -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              class="block text-[11px] uppercase tracking-[0.12em] text-gray-400 font-medium mb-2"
            >
              {{ L.email ?? "Email" }}
            </label>
            <input
              v-model="form.email"
              type="email"
              dir="ltr"
              required
              class="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-900 font-light focus:ring-1 focus:ring-gray-900 focus:border-gray-900 transition-colors"
            />
          </div>
          <div>
            <label
              class="block text-[11px] uppercase tracking-[0.12em] text-gray-400 font-medium mb-2"
            >
              {{ L.phone ?? "Phone" }} <span class="normal-case text-gray-300">{{ L.optional ?? "(optional)" }}</span>
            </label>
            <input
              v-model="form.phone"
              type="tel"
              dir="ltr"
              class="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-900 font-light focus:ring-1 focus:ring-gray-900 focus:border-gray-900 transition-colors"
            />
          </div>
        </div>

        <!-- Company -->
        <div>
          <label
            class="block text-[11px] uppercase tracking-[0.12em] text-gray-400 font-medium mb-2"
          >
              {{ L.company ?? "Company" }} <span class="normal-case text-gray-300">{{ L.optional ?? "(optional)" }}</span>
          </label>
          <input
            v-model="form.company"
            type="text"
            class="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-900 font-light focus:ring-1 focus:ring-gray-900 focus:border-gray-900 transition-colors"
          />
        </div>

        <!-- Subject -->
        <div>
          <label
            class="block text-[11px] uppercase tracking-[0.12em] text-gray-400 font-medium mb-2"
          >
              {{ L.subject ?? "Subject" }}
            </label>
          <input
            v-model="form.subject"
            type="text"
            required
            :placeholder="L.subjectPlaceholder ?? 'A few words on the subject'"
            class="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-900 font-light focus:ring-1 focus:ring-gray-900 focus:border-gray-900 transition-colors placeholder-gray-300"
          />
        </div>

        <!-- Message -->
        <div>
          <label
            class="block text-[11px] uppercase tracking-[0.12em] text-gray-400 font-medium mb-2"
          >
              {{ L.message ?? "Message" }}
            </label>
          <textarea
            v-model="form.message"
            rows="5"
            required
            :placeholder="L.messagePlaceholder ?? 'Tell us more'"
            class="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-900 font-light focus:ring-1 focus:ring-gray-900 focus:border-gray-900 transition-colors resize-y placeholder-gray-300"
          ></textarea>
        </div>

        <!-- Submit -->
        <div class="pt-2">
          <button
            type="submit"
            :disabled="submitting"
            class="inline-flex items-center gap-3 bg-gray-900 text-white px-10 py-3.5 text-sm font-medium hover:bg-gray-800 transition-colors rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ submitting ? (L.sending ?? "Sending…") : (L.send ?? "Send message") }}
            <svg
              v-if="!submitting"
              class="w-4 h-4 rtl:rotate-180"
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
          </button>
        </div>
      </form>

      <!-- Sent -->
      <div v-if="submitted" class="mt-8 p-6 bg-stone-50 rounded-2xl" role="status">
        <p class="text-sm text-gray-900 font-light">
          {{
            contactPage?.successMessage ||
            "Thank you. Your message is with us, and we usually reply within 2 to 3 hours in office hours."
          }}
        </p>
      </div>

      <!-- Not sent: offer the same message through the visitor's own WhatsApp or email -->
      <div class="mt-6">
        <div v-if="failed" class="rounded-2xl bg-stone-50 p-6" role="alert">
          <p class="text-sm text-gray-900 font-light mb-4">
            {{ L.failed ?? failedText }}
          </p>
          <div class="flex flex-wrap gap-3">
            <a
              :href="whatsappLink"
              target="_blank"
              rel="noopener"
              class="inline-flex items-center h-10 bg-gray-900 text-white px-5 text-sm font-medium hover:bg-gray-800 transition-colors rounded-full"
            >
              {{ L.sendWhatsapp ?? "Send on WhatsApp" }}
            </a>
            <a
              :href="mailLink"
              class="inline-flex items-center h-10 border border-gray-300 text-gray-900 px-5 text-sm font-medium hover:border-gray-900 transition-colors rounded-full"
            >
              {{ L.sendEmail ?? "Send by email" }}
            </a>
          </div>
        </div>
      </div>
    </PageSection>

    <PageClosing
      :text="L.closingText ?? 'Looking for a café, a product or a franchise?'"
      :links="[
        { label: L.ourBrands ?? 'Our brands', to: '/brands' },
        { label: L.franchising ?? 'Franchising', to: '/franchising' },
      ]"
    />
  </div>
</template>

<script setup>
import { useSanityQuery } from "~/composables/useSanity";

const { data: englishPage } = await useSanityQuery(
  "contact-page",
  `*[_type == "contactPage"][0] {
    eyebrow,
    heading,
    subtitle,
    email,
    location,
    phone,
    formEyebrow,
    inquiryTypes,
    successMessage
  }`,
);

// In Kurdish and Arabic the translated words are laid over the English record
// from the content system. The enquiry types stay in English underneath, so the
// team always reads the same five types; only their labels are translated.
const { text, localizedHead } = useLocale();
const L = text("contact");
const contactPage = computed(() => {
  if (!L.value.heading) return englishPage.value;
  // Only the page's own sentences are replaced. The email address and phone
  // number stay as they are in the content system.
  const { eyebrow, heading, subtitle, formEyebrow, location, successMessage } = L.value;
  return { ...englishPage.value, eyebrow, heading, subtitle, formEyebrow, location, successMessage };
});

const displayEmail = computed(
  () => contactPage.value?.email || "contact@banzab.com",
);
const displayLocation = computed(
  () => contactPage.value?.location || "Erbil, Kurdistan Region, Iraq",
);
const displayPhone = computed(() => contactPage.value?.phone || null);

const fallbackInquiryTypes = [
  "Franchising",
  "Partnerships & supply",
  "Catering & events",
  "Press & media",
  "General enquiry",
];

// The digits of the phone number, for the WhatsApp link.
const whatsappNumber = computed(
  () => (displayPhone.value || "+9647504005558").replace(/\D/g, ""),
);

const displayInquiryTypes = computed(() => {
  return contactPage.value?.inquiryTypes?.length
    ? contactPage.value.inquiryTypes
    : fallbackInquiryTypes;
});

useHead(() =>
  localizedHead({
    title: L.value.seoTitle ?? "Contact | Banzab Co.",
    description:
      L.value.seoDescription ??
      "Contact Banzab Co. in Erbil by WhatsApp, email or the form, for franchising, partnerships and supply, catering and events, and press.",
    path: "/contact",
  }),
);

const form = reactive({
  type: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  company: "",
  subject: "",
  message: "",
});

// Links such as /contact?type=franchising open the form with that type chosen.
const route = useRoute();
const requestedType = String(route.query.type || "").toLowerCase();
if (requestedType) {
  const match = displayInquiryTypes.value.find((type) =>
    String(type).toLowerCase().startsWith(requestedType),
  );
  if (match) form.type = match;
}

// If the page cannot send the message, the visitor can still send what they
// typed in one tap, through their own WhatsApp or email app.
const failedText =
  "Your message could not be sent from this page. Nothing is lost: send it in one tap instead.";
const messageText = computed(() =>
  [
    form.type ? `About: ${form.type}` : "",
    `Name: ${[form.firstName, form.lastName].filter(Boolean).join(" ")}`,
    `Email: ${form.email}`,
    form.phone ? `Phone: ${form.phone}` : "",
    form.company ? `Company: ${form.company}` : "",
    "",
    form.message,
  ]
    .filter((line, index) => line || index === 5)
    .join("\n"),
);
const whatsappLink = computed(
  () => `https://wa.me/${whatsappNumber.value}?text=${encodeURIComponent(messageText.value)}`,
);
const mailLink = computed(
  () =>
    `mailto:${displayEmail.value}?subject=${encodeURIComponent(form.subject || "Message from banzab.com")}&body=${encodeURIComponent(messageText.value)}`,
);

const { $measure } = useNuxtApp();
const submitting = ref(false);
const submitted = ref(false);
const failed = ref(false);

async function submitForm() {
  submitting.value = true;
  failed.value = false;

  try {
    await $fetch("/api/contact", {
      method: "POST",
      body: {
        type: form.type,
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        phone: form.phone,
        company: form.company,
        subject: form.subject,
        message: form.message,
      },
    });
    submitted.value = true;
    $measure("Enquiry sent", { form: "contact", about: form.type || "not chosen" });

    setTimeout(() => {
      Object.keys(form).forEach((key) => {
        form[key] = "";
      });
      submitted.value = false;
    }, 5000);
  } catch (error) {
    console.error("Form submission error:", error);
    failed.value = true;
  } finally {
    submitting.value = false;
  }
}
</script>
