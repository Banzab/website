<template>
  <div class="pt-14 md:pt-16 brand-accent">
    <!-- Back link -->
    <div class="max-w-6xl mx-auto px-6 md:px-8 mb-6">
      <NuxtLink
        :to="lp('/brands/smoothie-season')"
        class="inline-flex items-center gap-2 text-sm text-gray-400 font-light hover:text-gray-900 transition-colors"
      >
        <svg class="w-4 h-4 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 17l-4-4m0 0l4-4m-4 4h18" />
        </svg>
        <span>{{ brand.name || "Smoothie Season" }}</span>
      </NuxtLink>
    </div>

    <!-- The same opening as the Smoothie Season page: logo, title, one line of links -->
    <PageHeader :title="t.h1" :intro="t.lead" tight>
      <template #before>
        <img :src="brand.logo" alt="" width="640" height="165" class="block w-[250px] h-auto mb-8 md:mb-9" />
      </template>
    </PageHeader>
    <BrandTabs active="gift" class="mb-8 md:mb-10" />

    <!-- The how-to video, kept on this site -->
    <div class="max-w-6xl mx-auto px-6 md:px-8">
      <SiteVideo
        :video="video"
        :title="t.vH"
        :play-label="t.pPlay"
        :pause-label="t.pPause"
        class="!rounded-2xl md:!rounded-3xl"
      />
      <dl class="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-6 mt-8 md:mt-10 mb-4 md:mb-6">
        <div>
          <dt class="text-[11px] uppercase tracking-[0.12em] text-gray-400 font-medium mb-1.5">{{ t.fValues }}</dt>
          <dd class="text-sm text-gray-900 font-light leading-relaxed" dir="ltr">30,000 · 50,000 · 100,000</dd>
        </div>
        <div>
          <dt class="text-[11px] uppercase tracking-[0.12em] text-gray-400 font-medium mb-1.5">{{ t.fWhere }}</dt>
          <dd class="text-sm text-gray-900 font-light leading-relaxed">{{ brand.name || "Smoothie Season" }}</dd>
        </div>
      </dl>
    </div>

    <!-- Part 1: buying a card, with the three real cards -->
    <PageSection anchor="buy" :label="t.k1" :title="t.buyH">
      <div class="gift-band gift-band--centre rounded-2xl md:rounded-3xl px-6 py-8 md:px-12 md:py-12 mb-10 md:mb-12">
        <GiftCardFan :label="brand.gift?.alt" />
      </div>
      <ol class="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
        <li v-for="(step, index) in buySteps" :key="step.title" class="flex gap-4">
          <span class="step-number">{{ index + 1 }}</span>
          <div>
            <h3 class="text-lg font-normal text-gray-900 tracking-tight mb-1.5">{{ step.title }}</h3>
            <p class="text-base text-gray-500 font-light leading-relaxed">{{ step.text }}</p>
          </div>
        </li>
      </ol>
    </PageSection>

    <!-- Part 2: using a card -->
    <PageSection anchor="use" :label="t.k2" :title="t.useH">
      <img
        src="/brands/smoothie-season/gift-card/gifting.jpg"
        :alt="t.usePic"
        width="1600"
        height="825"
        loading="lazy"
        class="w-full h-auto rounded-2xl md:rounded-3xl bg-gray-100 mb-10 md:mb-12"
      />
      <ol class="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
        <li v-for="(step, index) in useSteps" :key="step.title" class="flex gap-4">
          <span class="step-number">{{ index + 1 }}</span>
          <div>
            <h3 class="text-lg font-normal text-gray-900 tracking-tight mb-1.5">{{ step.title }}</h3>
            <p class="text-base text-gray-500 font-light leading-relaxed">{{ step.text }}</p>
          </div>
        </li>
      </ol>
    </PageSection>

    <!-- Balance -->
    <PageSection anchor="balance" :title="t.balH">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-start">
        <form class="flex flex-col gap-4" novalidate @submit.prevent="checkBalance">
          <p v-if="!BALANCE_API" class="rounded-xl bg-[#7FC56D]/20 px-4 py-3 text-sm text-gray-900">
            {{ t.balSoon }}
          </p>
          <p class="text-base text-gray-500 font-light leading-relaxed">{{ t.balD }}</p>
          <label class="flex flex-col gap-2 text-sm text-gray-900">
            <span class="flex items-center gap-2.5"><b class="pin-number" dir="ltr">1</b>{{ t.balNum }}</span>
            <input
              v-model="cardNumber"
              name="card"
              autocomplete="off"
              autocapitalize="characters"
              spellcheck="false"
              maxlength="24"
              placeholder="SS"
              dir="ltr"
              :disabled="!BALANCE_API"
              class="balance-input"
            />
          </label>
          <label class="flex flex-col gap-2 text-sm text-gray-900">
            <span class="flex items-center gap-2.5"><b class="pin-number" dir="ltr">2</b>{{ t.balPin }}</span>
            <input
              v-model="cardPin"
              name="pin"
              autocomplete="off"
              inputmode="numeric"
              pattern="[0-9]*"
              maxlength="4"
              placeholder="••••"
              dir="ltr"
              :disabled="!BALANCE_API"
              class="balance-input"
            />
          </label>
          <button
            type="submit"
            :disabled="!BALANCE_API || balance.state === 'wait'"
            class="inline-flex items-center justify-center h-12 px-6 rounded-full bg-gray-900 text-white text-sm font-medium transition hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            {{ t.balBtn }}
          </button>
          <div v-if="balance.state" aria-live="polite" class="rounded-xl border border-gray-200 px-4 py-4 text-sm text-gray-900">
            <template v-if="balance.state === 'wait'">{{ t.balWait }}</template>
            <span v-else-if="balance.state === 'missing'" class="text-red-700">{{ t.balErr }}</span>
            <span v-else-if="balance.state === 'failed'" class="text-red-700">{{ t.balFail }}</span>
            <span v-else-if="balance.state === 'limited'" class="text-red-700">{{ t.balLimit }}</span>
            <span v-else-if="balance.state === 'blocked'" class="text-red-700">{{ t.balBlocked }}</span>
            <span v-else-if="balance.state === 'not_activated'" class="text-red-700">{{ t.balInactive }}</span>
            <span v-else-if="balance.state === 'expired'" class="text-red-700">
              {{ t.balExpired }} <bdi dir="ltr">{{ balance.data.validUntil }}</bdi>
            </span>
            <template v-else>
              <span class="block text-xs uppercase tracking-[0.12em] text-gray-500">{{ t.balLeft }}</span>
              <span class="block text-3xl font-light tracking-tight my-1" dir="ltr">{{ money(balance.data.balance) }}</span>
              <span v-if="balance.data.validUntil" class="block text-gray-500">
                {{ t.balValid }} <bdi dir="ltr">{{ balance.data.validUntil }}</bdi>
              </span>
              <ul v-if="balanceHistory.length" :aria-label="t.balHist" class="mt-3 border-t border-gray-200">
                <li
                  v-for="(visit, index) in balanceHistory"
                  :key="index"
                  class="flex justify-between gap-4 py-2 border-b border-gray-200 last:border-0"
                >
                  <span><bdi dir="ltr">{{ visit.date || "" }}</bdi> · {{ visit.branch || "" }}</span>
                  <bdi dir="ltr">{{ money(visit.total) }}</bdi>
                </li>
              </ul>
            </template>
          </div>
          <p class="text-sm text-gray-500 font-light leading-relaxed">{{ t.balNote }}</p>
          <p class="text-sm text-gray-500 font-light leading-relaxed">{{ t.balAsk }}</p>
        </form>
        <div class="relative" dir="ltr" role="img" :aria-label="t.cardsAlt">
          <img
            src="/brands/smoothie-season/gift-card/card-back.jpg"
            alt=""
            width="877"
            height="553"
            loading="lazy"
            class="block w-full h-auto rounded-[4.2%/6.6%] shadow-xl"
          />
          <span class="pin-number pin-on-card" style="left: 3%; top: 24%">1</span>
          <span class="pin-number pin-on-card" style="left: 59%; top: 24%">2</span>
        </div>
      </div>
    </PageSection>

    <!-- Questions -->
    <PageSection anchor="faq" :title="t.qH">
      <div class="border-t border-gray-200">
        <details v-for="item in questions" :key="item.question" class="group border-b border-gray-200">
          <summary
            class="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-light text-gray-900 [&::-webkit-details-marker]:hidden"
          >
            <span>{{ item.question }}</span>
            <span class="text-gray-400 text-xl leading-none transition-transform group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <p class="pb-5 text-base text-gray-500 font-light leading-relaxed max-w-2xl">{{ item.answer }}</p>
        </details>
      </div>
    </PageSection>

    <!-- Help -->
    <PageSection anchor="help" :title="t.hH">
      <p class="text-base md:text-lg text-gray-500 font-light leading-relaxed mb-6 max-w-xl">{{ t.hD }}</p>
      <div class="flex flex-wrap gap-3">
        <a
          href="https://wa.me/9647504005558"
          target="_blank"
          rel="noopener"
          class="inline-flex items-center h-11 px-6 rounded-full bg-[#7FC56D] text-gray-900 text-sm font-medium hover:brightness-95 transition"
        >
          WhatsApp
        </a>
        <a
          href="mailto:contact@banzab.com"
          class="inline-flex items-center h-11 px-6 rounded-full border border-gray-900 text-gray-900 text-sm font-medium hover:bg-gray-900 hover:text-white transition-colors"
        >
          {{ t.email }}
        </a>
      </div>
      <p class="mt-4 text-sm text-gray-500 font-light">
        WhatsApp <bdi dir="ltr">+964 750 400 5558</bdi> · contact@banzab.com
      </p>
    </PageSection>

    <!-- Terms -->
    <PageSection anchor="terms" :title="t.tH">
      <ol class="list-decimal ps-5 space-y-2 text-sm text-gray-500 font-light leading-relaxed max-w-2xl">
        <li v-for="term in terms" :key="term">{{ term }}</li>
      </ol>
    </PageSection>

    <PageClosing v-if="brand.closing" :text="brand.closing.text" :links="brand.closing.links" />
  </div>
</template>

<script setup>
import { giftCardText } from "~/locales/giftCard";
import { brandPageIn } from "~/utils/brandPages";
import { withLocale } from "~/utils/locales";
import { SITE_URL, jsonLd } from "~/utils/seo";

const PATH = "/brands/smoothie-season/gift-card";
const FILES = "/brands/smoothie-season/gift-card";

// The address that answers a balance request (server/api/gift-card-balance.post.ts).
// It is on once PRIME_GIFT_CARD_KEY is set in the hosting settings and the site is
// deployed again. Until then the form is shown switched off, with a note to ask
// the cashier.
const BALANCE_API = useRuntimeConfig().public.giftCardBalance ? "/api/gift-card-balance" : "";

const { locale, lp, localizedHead } = useLocale();
const t = computed(() => giftCardText[locale.value.code] || giftCardText.en);
const brand = computed(() => brandPageIn("smoothie-season", locale.value.code) || {});

const video = {
  hd: `${FILES}/how-to-1080.mp4`,
  light: `${FILES}/how-to-720.mp4`,
  poster: `${FILES}/video.jpg`,
};

const steps = (prefix) =>
  [1, 2, 3, 4].map((n) => ({ title: t.value[`${prefix}${n}t`], text: t.value[`${prefix}${n}d`] }));
const buySteps = computed(() => steps("b"));
const useSteps = computed(() => steps("u"));

// A question marked 1 has an answer that depends on the online balance check.
const questions = computed(() =>
  t.value.faq.map(([question, answer, about]) => ({
    question,
    answer: about === 1 ? (BALANCE_API ? t.value.faqBalOn : t.value.faqBalOff) : answer,
  })),
);
const terms = computed(() => ["t1", "t4", "t2", "t3", "t5", "t6"].map((key) => t.value[key]));

// Balance check: sends the card number and PIN to the till system and shows
// what is left. Nothing is kept on this page.
const cardNumber = ref("");
const cardPin = ref("");
const balance = reactive({ state: "", data: {} });
const balanceHistory = computed(() =>
  Array.isArray(balance.data.history) ? balance.data.history.slice(0, 10) : [],
);
const money = (amount) => `${Number(amount).toLocaleString("en-US")} IQD`;

async function checkBalance() {
  if (!BALANCE_API) return;
  const card = cardNumber.value.replace(/\s+/g, "").toUpperCase();
  const pin = cardPin.value.trim();
  if (card.length < 4 || !/^\d{4}$/.test(pin)) {
    balance.state = "missing";
    return;
  }
  balance.state = "wait";
  try {
    const response = await fetch(BALANCE_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ card, pin }),
    });
    if (response.status === 404) {
      balance.state = "missing";
      return;
    }
    if (response.status === 429) {
      balance.state = "limited";
      return;
    }
    if (!response.ok) throw new Error("unavailable");
    balance.data = await response.json();
    balance.state = ["expired", "blocked", "not_activated"].includes(balance.data.status)
      ? balance.data.status
      : "shown";
    cardPin.value = "";
  } catch {
    balance.state = "failed";
  }
}

// Cards and earlier links point here with #ckb or #ar for the language.
onMounted(() => {
  const asked = { "#ckb": "ckb", "#ku": "ckb", "#ar": "ar" }[window.location.hash];
  if (asked && asked !== locale.value.code) navigateTo(withLocale(PATH, asked), { replace: true });
});

useHead(() => {
  const english = locale.value.code === "en";
  const head = localizedHead({
    title: `${t.value.tab} | Banzab Co.`,
    description: english
      ? "How to buy and use a Smoothie Season gift card: watch the short video, pay at a branch and check your balance. In English, Kurdish and Arabic."
      : t.value.lead,
    path: PATH,
    image: `${SITE_URL}${FILES}/video.jpg`,
  });
  return {
    ...head,
    script: [
      ...(head.script || []),
      jsonLd({
        "@type": "VideoObject",
        name: "How to Use Your Smoothie Season Gift Card",
        description:
          "How to use your Smoothie Season gift card, in 45 seconds: choose your amount at the counter, give it or keep it, pay with it at Smoothie Season branches, and keep using it until the balance reaches zero.",
        thumbnailUrl: [`${SITE_URL}${FILES}/video.jpg`],
        uploadDate: "2026-12-20",
        duration: "PT45S",
        embedUrl: "https://www.youtube-nocookie.com/embed/ls026VZcyOw",
        contentUrl: `${SITE_URL}${FILES}/how-to-1080.mp4`,
        inLanguage: "en",
      }),
    ],
  };
});
</script>

<style scoped>
.step-number,
.pin-number {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background: #7fc56d;
  color: #020000;
  font-weight: 500;
}
.step-number {
  width: 28px;
  height: 28px;
  font-size: 13px;
  margin-top: 2px;
}
.pin-number {
  width: 22px;
  height: 22px;
  font-size: 12px;
}
.pin-on-card {
  position: absolute;
  width: 26px;
  height: 26px;
  font-size: 13px;
  box-shadow: 0 0 0 3px rgba(2, 0, 0, 0.35);
}
.balance-input {
  width: 100%;
  height: 48px;
  border-radius: 12px;
  border: 1px solid #d1d5db;
  background: #fff;
  padding: 0 16px;
  font-size: 16px;
  color: #020000;
}
.balance-input:disabled {
  background: #f9fafb;
  color: #6b7280;
  cursor: not-allowed;
}
.balance-input:focus-visible {
  outline: 2px solid #020000;
  outline-offset: 2px;
}
</style>
