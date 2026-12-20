<template>
  <!-- Share a post: the usual networks, the phone's own share sheet where it
       exists, and a button that copies the link. -->
  <div
    class="flex flex-wrap items-center gap-1.5 sm:gap-2"
    :class="centered ? 'justify-center' : ''"
  >
    <!-- On a phone the word sits on its own line, so the buttons stay in one row -->
    <span
      class="mb-1 basis-full text-[11px] font-medium uppercase tracking-[0.12em] text-gray-400 rtl:tracking-normal sm:mb-0 sm:me-1 sm:basis-auto"
      :class="centered ? 'text-center' : ''"
    >
      {{ labels.share }}
    </span>
    <a
      v-for="network in networks"
      :key="network.id"
      :href="network.href"
      target="_blank"
      rel="noopener noreferrer"
      class="share-button"
      :aria-label="`${labels.shareOn} ${network.name}`"
      :title="network.name"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" v-html="network.icon"></svg>
    </a>
    <button
      v-if="canShare"
      type="button"
      class="share-button"
      :aria-label="labels.more"
      :title="labels.more"
      @click="shareSheet"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 15V4m0 0L8 8m4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
      </svg>
    </button>
    <button
      type="button"
      class="share-button"
      :class="{ 'is-done': copied }"
      :aria-label="copied ? labels.copied : labels.copy"
      :title="copied ? labels.copied : labels.copy"
      @click="copyLink"
    >
      <svg v-if="copied" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m5 12.5 4.5 4.5L19 7.5" />
      </svg>
      <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
      </svg>
    </button>
    <span class="sr-only" role="status">{{ copied ? labels.copied : "" }}</span>
  </div>
</template>

<script setup>
const props = defineProps({
  // The post's full address and its heading, in the page's language.
  url: { type: String, required: true },
  title: { type: String, default: "" },
  // { share, shareOn, copy, copied, more } in the page's language.
  labels: { type: Object, required: true },
  centered: { type: Boolean, default: false },
});

const ICONS = {
  whatsapp: '<path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967c-.273-.099-.471-.148-.67.15c-.197.297-.767.966-.94 1.164c-.173.199-.347.223-.644.075c-.297-.15-1.255-.463-2.39-1.475c-.883-.788-1.48-1.761-1.653-2.059c-.173-.297-.018-.458.13-.606c.134-.133.298-.347.446-.52s.198-.298.298-.497c.099-.198.05-.371-.025-.52s-.669-1.612-.916-2.207c-.242-.579-.487-.5-.669-.51a13 13 0 0 0-.57-.01c-.198 0-.52.074-.792.372c-.272.297-1.04 1.016-1.04 2.479c0 1.462 1.065 2.875 1.213 3.074s2.096 3.2 5.077 4.487c.709.306 1.262.489 1.694.625c.712.227 1.36.195 1.871.118c.571-.085 1.758-.719 2.006-1.413s.248-1.289.173-1.413c-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214l-3.741.982l.998-3.648l-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884c2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.9 11.9 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413"/>',
  facebook: '<path fill="currentColor" d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978c.401 0 .955.042 1.468.103a9 9 0 0 1 1.141.195v3.325a9 9 0 0 0-.653-.036a27 27 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.7 1.7 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103l-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647"/>',
  x: '<path fill="currentColor" d="M14.234 10.162L22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299l-.929-1.329L3.076 1.56h3.182l5.965 8.532l.929 1.329l7.754 11.09h-3.182z"/>',
  linkedin: '<path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037c-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85c3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.06 2.06 0 0 1-2.063-2.065a2.064 2.064 0 1 1 2.063 2.065m1.782 13.019H3.555V9h3.564zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/>',
  telegram: '<path fill="currentColor" d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12a12 12 0 0 0 12-12A12 12 0 0 0 12 0zm4.962 7.224c.1-.002.321.023.465.14a.5.5 0 0 1 .171.325c.016.093.036.306.02.472c-.18 1.898-.962 6.502-1.36 8.627c-.168.9-.499 1.201-.82 1.23c-.696.065-1.225-.46-1.9-.902c-1.056-.693-1.653-1.124-2.678-1.8c-1.185-.78-.417-1.21.258-1.91c.177-.184 3.247-2.977 3.307-3.23c.007-.032.014-.15-.056-.212s-.174-.041-.249-.024q-.159.037-5.061 3.345q-.72.495-1.302.48c-.428-.008-1.252-.241-1.865-.44c-.752-.245-1.349-.374-1.297-.789q.04-.324.893-.663q5.247-2.286 6.998-3.014c3.332-1.386 4.025-1.627 4.476-1.635"/>',
};

const networks = computed(() => {
  const url = encodeURIComponent(props.url);
  const title = encodeURIComponent(props.title);
  return [
    { id: "whatsapp", name: "WhatsApp", href: `https://wa.me/?text=${title}%20${url}` },
    { id: "facebook", name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${url}` },
    { id: "x", name: "X", href: `https://x.com/intent/tweet?text=${title}&url=${url}` },
    { id: "linkedin", name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
    { id: "telegram", name: "Telegram", href: `https://t.me/share/url?url=${url}&text=${title}` },
  ].map((network) => ({ ...network, icon: ICONS[network.id] }));
});

// The phone's own share sheet (Instagram, Snapchat, Messages and the rest),
// offered only where the browser has one.
const canShare = ref(false);
onMounted(() => {
  canShare.value = typeof navigator.share === "function";
});
function shareSheet() {
  navigator.share({ title: props.title, url: props.url }).catch(() => {});
}

const copied = ref(false);
let copiedTimer = null;
async function copyLink() {
  try {
    await navigator.clipboard.writeText(props.url);
  } catch {
    // Older browsers: copy through a hidden text box.
    const box = document.createElement("textarea");
    box.value = props.url;
    box.setAttribute("readonly", "");
    box.style.position = "fixed";
    box.style.opacity = "0";
    document.body.appendChild(box);
    box.select();
    try {
      document.execCommand("copy");
    } finally {
      box.remove();
    }
  }
  copied.value = true;
  window.clearTimeout(copiedTimer);
  copiedTimer = window.setTimeout(() => {
    copied.value = false;
  }, 2500);
}
onBeforeUnmount(() => window.clearTimeout(copiedTimer));
</script>

<style>
.share-button {
  display: inline-grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 9999px;
  border: 1px solid #e5e7eb;
  background: #fff;
  color: #4b5563;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s, border-color 0.2s;
}
.share-button svg {
  width: 17px;
  height: 17px;
}
@media (max-width: 480px) {
  .share-button {
    width: 38px;
    height: 38px;
  }
}
.share-button:hover,
.share-button.is-done {
  background: #111827;
  border-color: #111827;
  color: #fff;
}
.share-button:focus-visible {
  outline: 2px solid #111827;
  outline-offset: 2px;
}
</style>
