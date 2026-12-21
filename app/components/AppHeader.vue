<template>
  <nav
    :class="[
      'absolute top-0 left-0 right-0 z-50',
      isHomePage ? 'bg-transparent' : 'bg-white border-b border-gray-100',
      rtl && 'script-arabic',
    ]"
    :dir="rtl ? 'rtl' : 'ltr'"
  >
    <div :class="containerClass">
      <div
        class="grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] gap-x-4 lg:gap-x-6 items-center h-16 md:h-[72px]"
      >
        <!-- Logo -->
        <div class="justify-self-start">
          <NuxtLink :to="$lp('/')" class="block" aria-label="Banzab home">
            <img
              v-if="logoUrl"
              :src="logoUrl"
              alt="Banzab"
              class="h-7 md:h-8 w-auto"
            />
            <span
              v-else
              class="text-xl font-medium tracking-tight text-gray-900"
            >
              Banzab
            </span>
          </NuxtLink>
        </div>

        <!-- Desktop navigation, in the middle column so it is centred without overlapping -->
        <div class="hidden md:flex items-center gap-6 lg:gap-10 whitespace-nowrap">
          <NuxtLink
            v-for="item in navigation"
            :key="item.name"
            :to="$lp(item.href)"
            class="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors duration-200"
            active-class="!text-gray-900"
          >
            {{ item.name }}
          </NuxtLink>
        </div>

        <!-- Get in touch Button - Desktop -->
        <div class="hidden md:flex items-center gap-3 justify-self-end">
          <!-- On narrower screens the button is the globe alone, so the menu keeps its room -->
          <LanguageButton class="hidden lg:block" />
          <LanguageButton compact class="lg:hidden" />
          <NuxtLink
            :to="$lp('/contact')"
            class="inline-flex items-center h-10 bg-brand-amber text-gray-900 px-5 text-sm font-medium whitespace-nowrap hover:brightness-95 transition rounded-full"
          >
            {{ C.nav?.getInTouch ?? "Get in touch" }}
          </NuxtLink>
        </div>

        <!-- Phone menu button -->
        <div class="md:hidden justify-self-end flex items-center gap-1.5">
          <LanguageButton compact />
          <button
            type="button"
            class="focus:outline-none w-11 h-11 -me-2.5 flex items-center justify-center text-gray-900"
            :aria-label="C.openMenu ?? 'Open menu'"
            aria-controls="phone-menu"
            :aria-expanded="mobileMenuOpen"
            @click="mobileMenuOpen = true"
          >
            <span class="w-6 h-6 flex flex-col justify-center items-center space-y-1.5">
              <span class="block w-6 h-0.5 bg-current"></span>
              <span class="block w-6 h-0.5 bg-current"></span>
              <span class="block w-6 h-0.5 bg-current"></span>
            </span>
          </button>
        </div>
      </div>
    </div>

    <!-- Phone menu: a full-screen sheet, so it never sits on top of page content -->
    <Teleport to="body">
      <Transition name="phone-menu">
        <div
          v-if="mobileMenuOpen"
          id="phone-menu"
          class="md:hidden fixed inset-0 z-[100] bg-white flex flex-col overflow-y-auto"
          :class="{ 'script-arabic': rtl }"
          :dir="rtl ? 'rtl' : 'ltr'"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          @keydown.esc="mobileMenuOpen = false"
        >
          <!-- Same top row as the page header: logo left, close right -->
          <div :class="[containerClass, 'w-full flex-shrink-0']">
            <div
              class="flex justify-between items-center h-16 border-b border-gray-100"
            >
              <NuxtLink :to="$lp('/')" class="block" @click="mobileMenuOpen = false">
                <img
                  v-if="logoUrl"
                  :src="logoUrl"
                  alt="Banzab"
                  class="h-7 w-auto"
                />
                <span
                  v-else
                  class="text-xl font-medium tracking-tight text-gray-900"
                >
                  Banzab
                </span>
              </NuxtLink>
              <button
                ref="closeButton"
                type="button"
                class="focus:outline-none w-11 h-11 -me-2.5 flex items-center justify-center text-gray-900"
                :aria-label="C.closeMenu ?? 'Close menu'"
                @click="mobileMenuOpen = false"
              >
                <span class="relative block w-6 h-6">
                  <span
                    class="absolute left-0 top-1/2 block w-6 h-0.5 -mt-px bg-current rotate-45"
                  ></span>
                  <span
                    class="absolute left-0 top-1/2 block w-6 h-0.5 -mt-px bg-current -rotate-45"
                  ></span>
                </span>
              </button>
            </div>
          </div>

          <!-- Pages -->
          <div :class="[containerClass, 'w-full flex-1 pt-4']">
            <NuxtLink
              v-for="item in menuLinks"
              :key="item.name"
              :to="$lp(item.href)"
              class="flex items-center justify-between py-5 border-b border-gray-100 text-3xl font-light tracking-tight text-gray-900"
              active-class="!text-gray-400"
              @click="mobileMenuOpen = false"
            >
              <span>{{ item.name }}</span>
              <svg
                class="w-5 h-5 text-gray-300 rtl:rotate-180"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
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

          <!-- Contact -->
          <div :class="[containerClass, 'w-full flex-shrink-0 pt-10 pb-8']">
            <NuxtLink
              :to="$lp('/contact')"
              class="block text-center bg-brand-amber text-gray-900 px-6 py-4 text-sm font-medium hover:brightness-95 transition rounded-full"
              @click="mobileMenuOpen = false"
            >
            {{ C.nav?.getInTouch ?? "Get in touch" }}
          </NuxtLink>
            <div
              class="mt-6 flex flex-col items-center gap-2 text-sm font-light text-gray-500"
            >
              <a
                href="https://wa.me/9647504005558"
                target="_blank"
                rel="noopener"
                class="hover:text-gray-900 transition-colors"
              >
                {{ C.whatsapp ?? "WhatsApp" }} <span dir="ltr">+964 750 400 5558</span>
              </a>
              <a
                href="mailto:contact@banzab.com"
                class="hover:text-gray-900 transition-colors"
              >
                contact@banzab.com
              </a>
            </div>
            <div class="mt-8 pt-6 border-t border-gray-100 flex items-center justify-center gap-6 text-sm">
              <NuxtLink
                v-for="item in switchLinks"
                :key="item.code"
                :to="item.to"
                :lang="item.hreflang"
                :hreflang="item.hreflang"
                :class="item.current ? 'font-medium text-gray-900' : 'font-light text-gray-500'"
                @click="mobileMenuOpen = false"
              >
                {{ item.label }}
              </NuxtLink>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </nav>
</template>

<script setup>
import { useSanityQuery } from "~/composables/useSanity";
import { urlFor } from "~/utils/sanity";

const mobileMenuOpen = ref(false);
const route = useRoute();

// The language of the page, and the header words in it.
const { barePath, rtl, text, switchLinks } = useLocale();
const C = text("chrome");

const navigation = computed(() => [
  { name: C.value.nav?.brands ?? "Brands", href: "/brands" },
  { name: C.value.nav?.franchising ?? "Franchising", href: "/franchising" },
  { name: C.value.nav?.newsroom ?? "Newsroom", href: "/newsroom" },
  { name: C.value.nav?.story ?? "Our Story", href: "/about" },
]);

// The phone menu also offers the home page, since the logo is its only other link.
const menuLinks = computed(() => [
  { name: C.value.nav?.home ?? "Home", href: "/" },
  ...navigation.value,
]);

const isHomePage = computed(() => barePath.value === "/");
const closeButton = ref(null);

// The header lines up with what is under it: the hero film on the home page
// (92% of the screen, at most 1280px), the page content everywhere else.
const containerClass = computed(() =>
  isHomePage.value
    ? "w-[92%] max-w-[1280px] mx-auto"
    : "max-w-6xl mx-auto px-6 md:px-8",
);

// While the menu is open the page behind it must not scroll.
watch(mobileMenuOpen, async (open) => {
  if (!import.meta.client) return;
  document.documentElement.style.overflow = open ? "hidden" : "";
  if (open) {
    await nextTick();
    closeButton.value?.focus();
  }
});

onBeforeUnmount(() => {
  if (import.meta.client) document.documentElement.style.overflow = "";
});

const { data: settings } = await useSanityQuery(
  "site-settings-header",
  `*[_type == "siteSettings"][0] {
    logoDark,
    logoLight
  }`,
);

const logoUrl = computed(() => {
  if (!settings.value) return null;
  const logo = settings.value.logoDark;
  if (!logo?.asset) return null;
  return urlFor(logo).height(64).auto("format").url();
});

watch(
  () => route.path,
  () => {
    mobileMenuOpen.value = false;
  },
);
</script>

<style>
.phone-menu-enter-active,
.phone-menu-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.phone-menu-enter-from,
.phone-menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
